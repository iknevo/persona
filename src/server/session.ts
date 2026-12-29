import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getI18n } from "@/i18n/server";
import { auth } from "./auth";

export type CurrentUser = { id: string; name: string };

export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const session = await auth.api.getSession({ headers: await headers() });
  return session ? { id: session.user.id, name: session.user.name } : null;
});

/** `path` is where to come back to after signing in, without the language. */
export async function requireUser(path: string): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) {
    const { href } = await getI18n();
    redirect(`${href("/sign-in")}?next=${encodeURIComponent(href(path))}`);
  }
  return user;
}
