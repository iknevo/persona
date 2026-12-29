import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthPage } from "@/components/auth-page";
import { Loading } from "@/components/loading";

export const metadata: Metadata = { title: "Create account" };

export default function SignUpPage({ searchParams }: PageProps<"/sign-up">) {
  return (
    <Suspense fallback={<Loading />}>
      <AuthPage mode="sign-up" searchParams={searchParams} />
    </Suspense>
  );
}
