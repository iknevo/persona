import { redirect } from "next/navigation";
import { getI18n } from "@/i18n/server";
import { safeReturnPath } from "@/lib/navigation";
import { getCurrentUser } from "@/server/session";
import { AuthForm } from "./auth-form";

type Props = {
  mode: "sign-in" | "sign-up";
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

/** Sent back by Better Auth when a link from a verification email does not work. */
const linkErrors = new Set(["TOKEN_EXPIRED", "INVALID_TOKEN", "USER_NOT_FOUND"]);

export async function AuthPage({ mode, searchParams }: Props) {
  const { next, error, deleted, erased } = await searchParams;
  const { href } = await getI18n();
  const returnTo = safeReturnPath(next, href("/dashboard"));
  if (await getCurrentUser()) redirect(returnTo);

  return (
    <AuthForm
      mode={mode}
      returnTo={returnTo}
      failed={error === undefined ? undefined : linkErrors.has(String(error)) ? "link" : "provider"}
      notice={erased !== undefined ? "erased" : deleted !== undefined ? "deleted" : undefined}
    />
  );
}
