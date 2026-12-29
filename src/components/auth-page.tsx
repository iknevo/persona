import { redirect } from "next/navigation";
import { getI18n } from "@/i18n/server";
import { safeReturnPath } from "@/lib/navigation";
import { getCurrentUser } from "@/server/session";
import { AuthForm } from "./auth-form";

type Props = {
  mode: "sign-in" | "sign-up";
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function AuthPage({ mode, searchParams }: Props) {
  const { next, error, deleted } = await searchParams;
  const { href } = await getI18n();
  const returnTo = safeReturnPath(next, href("/dashboard"));
  if (await getCurrentUser()) redirect(returnTo);

  return (
    <AuthForm
      mode={mode}
      returnTo={returnTo}
      providerFailed={error !== undefined}
      justDeleted={deleted !== undefined}
    />
  );
}
