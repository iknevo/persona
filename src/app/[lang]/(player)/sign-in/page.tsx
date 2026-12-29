import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthPage } from "@/components/auth-page";
import { Loading } from "@/components/loading";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.ui.auth.signInTitle };
}

export default function SignInPage({ searchParams }: PageProps<"/[lang]/sign-in">) {
  return (
    <Suspense fallback={<Loading />}>
      <AuthPage mode="sign-in" searchParams={searchParams} />
    </Suspense>
  );
}
