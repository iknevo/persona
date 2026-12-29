import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthPage } from "@/components/auth-page";
import { Loading } from "@/components/loading";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.ui.auth.signUpTitle };
}

export default function SignUpPage({ searchParams }: PageProps<"/[lang]/sign-up">) {
  return (
    <Suspense fallback={<Loading />}>
      <AuthPage mode="sign-up" searchParams={searchParams} />
    </Suspense>
  );
}
