import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading } from "@/components/loading";
import { TestRunner } from "@/components/test-runner";
import { getI18n } from "@/i18n/server";
import { questions } from "@/lib/test/questions";
import { requireUser } from "@/server/session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.ui.test.title };
}

export default function TestPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Test />
    </Suspense>
  );
}

async function Test() {
  const user = await requireUser("/test");
  const { t } = await getI18n();
  const items = questions.map(({ id, a, b }) => {
    const text = t.questions[id];
    return { id, prompt: text.prompt, a: text[a]!, b: text[b]! };
  });
  return <TestRunner userId={user.id} items={items} />;
}
