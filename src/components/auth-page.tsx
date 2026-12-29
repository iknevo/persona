import { redirect } from "next/navigation";
import { safeReturnPath } from "@/lib/navigation";
import { getCurrentUser } from "@/server/session";
import { AuthForm } from "./auth-form";

type Props = {
  mode: "sign-in" | "sign-up";
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function AuthPage({ mode, searchParams }: Props) {
  const { next, error } = await searchParams;
  const returnTo = safeReturnPath(next);
  if (await getCurrentUser()) redirect(returnTo);

  return <AuthForm mode={mode} returnTo={returnTo} providerFailed={error !== undefined} />;
}
