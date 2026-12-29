import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Loading } from "@/components/loading";
import { RestoreAccount } from "@/components/restore-account";
import { getI18n } from "@/i18n/server";
import { getCurrentUser } from "@/server/session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.ui.restore.title };
}

export default function RestorePage() {
  return (
    <Suspense fallback={<Loading />}>
      <Restore />
    </Suspense>
  );
}

async function Restore() {
  const { href } = await getI18n();
  const user = await getCurrentUser();
  if (!user) redirect(href("/sign-in"));
  if (!user.deletedAt) redirect(href("/dashboard"));
  return <RestoreAccount userId={user.id} deletedAt={user.deletedAt} />;
}
