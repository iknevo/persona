import "server-only";
import { auth } from "./auth";

/**
 * Marks the account as deleted and signs it out everywhere. Nothing is erased: the user can sign
 * in again and restore it.
 */
export async function softDeleteAccount(userId: string) {
  const { internalAdapter } = await auth.$context;
  // Mark first, so a failure part-way never leaves a signed-out account that is not deleted.
  await internalAdapter.updateUser(userId, { deletedAt: new Date() });
  await internalAdapter.deleteUserSessions(userId);
}

export async function restoreAccount(userId: string) {
  const { internalAdapter } = await auth.$context;
  await internalAdapter.updateUser(userId, { deletedAt: null });
}
