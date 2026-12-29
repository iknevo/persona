import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthPage } from "@/components/auth-page";
import { Loading } from "@/components/loading";

export const metadata: Metadata = { title: "Sign in" };

export default function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  return (
    <Suspense fallback={<Loading />}>
      <AuthPage mode="sign-in" searchParams={searchParams} />
    </Suspense>
  );
}
