import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getI18n } from "@/i18n/server";
import { scheduleCleanup } from "./cleanup";
import { getSession } from "./get-session";

export type CurrentUser = { id: string; name: string; email: string; deletedAt: Date | null };

/** Whoever is signed in, including someone who deleted their account and may want it back. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const session = await getSession();
  scheduleCleanup();
  if (!session) return null;
  const { id, name, email, deletedAt } = session.user;
  return { id, name, email, deletedAt: deletedAt ?? null };
});

/**
 * The signed-in user. Everyone else is sent to sign in, or to restore a deleted account.
 * `path` is where to come back to after signing in, without the language.
 */
export async function requireUser(path: string): Promise<CurrentUser> {
  const user = await getCurrentUser();
  const { href } = await getI18n();
  if (!user) {
    redirect(`${href("/sign-in")}?next=${encodeURIComponent(href(path))}`);
  }
  if (user.deletedAt) redirect(href("/restore"));
  return user;
}
