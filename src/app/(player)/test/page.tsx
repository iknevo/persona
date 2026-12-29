import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading } from "@/components/loading";
import { TestRunner } from "@/components/test-runner";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Take the test" };

export default function TestPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Test />
    </Suspense>
  );
}

async function Test() {
  const user = await requireUser("/test");
  return <TestRunner userId={user.id} />;
}
