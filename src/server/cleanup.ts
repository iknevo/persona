import "server-only";
import { after } from "next/server";
import { DAY_MS, RESTORE_DAYS } from "@/lib/account";
import { eraseAccount } from "./account";
import { connectMongo, db } from "./db";

/** Erases what the privacy policy says is not kept. */
async function removeExpiredData() {
  const now = Date.now();
  const expired = await db
    .collection("user")
    .find({ deletedAt: { $lte: new Date(now - RESTORE_DAYS * DAY_MS) } }, { projection: { _id: 1 } })
    .toArray();
  for (const { _id } of expired) await eraseAccount(String(_id));

  await Promise.all([
    // Sessions and rate limits hold IP addresses.
    db.collection("session").deleteMany({ expiresAt: { $lte: new Date(now) } }),
    db.collection("verification").deleteMany({ expiresAt: { $lte: new Date(now) } }),
    db.collection("rateLimit").deleteMany({ lastRequest: { $lte: now - DAY_MS } }),
  ]);
}

const HOUR_MS = 60 * 60 * 1000;
let lastRun = 0;

/**
 * Call during a request. After the response is sent, at most once an hour per server instance, this
 * erases expired data. A failed run is logged and tried again at the next one.
 */
export function scheduleCleanup() {
  const now = Date.now();
  if (now - lastRun < HOUR_MS) return;
  lastRun = now;
  after(async () => {
    try {
      await connectMongo();
      await removeExpiredData();
    } catch (error) {
      console.error("Could not remove expired data", error);
    }
  });
}
