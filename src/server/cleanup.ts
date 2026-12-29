import "server-only";
import { DAY_MS, RESTORE_DAYS } from "@/lib/account";
import { eraseAccount } from "./account";
import { db } from "./db";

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

/** Runs now and every hour. A failed run is logged and tried again at the next one. */
export function startCleanup() {
  const run = () =>
    removeExpiredData().catch((error) => console.error("Could not remove expired data", error));
  void run();
  setInterval(run, 60 * 60 * 1000).unref();
}
