import "server-only";
import { deleteAttempts } from "./attempts";
import { auth } from "./auth";
import { connectMongo } from "./db";

/**
 * Marks the account as deleted and signs it out everywhere. The user can sign in again and restore
 * it for RESTORE_DAYS, then cleanup.ts erases it.
 */
export async function softDeleteAccount(userId: string) {
  await connectMongo();
  const { internalAdapter } = await auth.$context;
  // Mark first, so a failure part-way never leaves a signed-out account that is not deleted.
  await internalAdapter.updateUser(userId, { deletedAt: new Date() });
  await internalAdapter.deleteUserSessions(userId);
}

export async function restoreAccount(userId: string) {
  await connectMongo();
  const { internalAdapter } = await auth.$context;
  await internalAdapter.updateUser(userId, { deletedAt: null });
}

/**
 * Permanently erases the account and everything that belongs to it. Anything new that is stored per
 * user must be erased here too.
 */
export async function eraseAccount(userId: string) {
  await connectMongo();
  const { internalAdapter } = await auth.$context;
  // The user goes last, so a failure part-way can be tried again.
  await deleteAttempts(userId);
  // Also deletes their sessions and their password, Google and GitHub sign-ins.
  await internalAdapter.deleteUser(userId);
}
