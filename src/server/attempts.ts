import "server-only";
import { ObjectId } from "mongodb";
import { TEST_VERSION } from "@/lib/test/questions";
import { score, type Answers, type Result } from "@/lib/test/scoring";
import { connectMongo, db } from "./db";

type AttemptDoc = Result & {
  _id: ObjectId;
  userId: string;
  testVersion: number;
  answers: Answers;
  createdAt: Date;
};

export type Attempt = Result & { id: string; createdAt: Date };

const attempts = db.collection<AttemptDoc>("attempts");

let indexReady: Promise<unknown> | undefined;
function ensureIndex() {
  indexReady ??= attempts.createIndex({ userId: 1, createdAt: -1 }).catch((error) => {
    indexReady = undefined;
    throw error;
  });
  return indexReady;
}

function toAttempt({ _id, type, totals, createdAt }: AttemptDoc): Attempt {
  return { id: _id.toHexString(), type, totals, createdAt };
}

export async function saveAttempt(userId: string, answers: Answers): Promise<Attempt> {
  await connectMongo();
  await ensureIndex();
  const doc: AttemptDoc = {
    _id: new ObjectId(),
    userId,
    testVersion: TEST_VERSION,
    answers,
    ...score(answers),
    createdAt: new Date(),
  };
  await attempts.insertOne(doc);
  return toAttempt(doc);
}

/** Every attempt by this user, newest first. */
export async function listAttempts(userId: string): Promise<Attempt[]> {
  await connectMongo();
  const docs = await attempts.find({ userId }).sort({ createdAt: -1 }).toArray();
  return docs.map(toAttempt);
}

export async function getLatestAttempt(userId: string): Promise<Attempt | null> {
  await connectMongo();
  const doc = await attempts.findOne({ userId }, { sort: { createdAt: -1 } });
  return doc && toAttempt(doc);
}

export async function deleteAttempts(userId: string) {
  await connectMongo();
  await attempts.deleteMany({ userId });
}

/** One attempt, or null if it does not exist or belongs to someone else. */
export async function getAttempt(userId: string, id: string): Promise<Attempt | null> {
  if (!ObjectId.isValid(id)) return null;
  await connectMongo();
  const doc = await attempts.findOne({ _id: new ObjectId(id), userId });
  return doc && toAttempt(doc);
}
