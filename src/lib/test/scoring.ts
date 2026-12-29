import * as z from "zod";
import { PAIRS, questions, type Pole } from "./questions";

export type Choice = "a" | "b";
export type Answers = Record<string, Choice>;
export type Totals = Record<Pole, number>;
export type Result = { type: string; totals: Totals };

/** Exactly one answer for every question, and nothing else. */
export const answersSchema: z.ZodType<Answers> = z.strictObject(
  Object.fromEntries(questions.map((q) => [q.id, z.enum(["a", "b"])])),
);

export function score(answers: Answers): Result {
  const totals: Totals = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  for (const q of questions) totals[q[answers[q.id]].pole] += 1;

  // Each pair has an odd number of questions, so the two sides are never equal.
  const type = PAIRS.map(([left, right]) =>
    totals[left] > totals[right] ? left : right,
  ).join("");

  return { type, totals };
}

/** Share of a pair's points that went to `pole`, from 0 to 100. */
export function share(totals: Totals, pole: Pole): number {
  const pair = PAIRS.find(([left, right]) => left === pole || right === pole)!;
  return Math.round((totals[pole] / (totals[pair[0]] + totals[pair[1]])) * 100);
}
