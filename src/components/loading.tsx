import { getI18n } from "@/i18n/server";

export async function Loading() {
  const { t } = await getI18n();
  return <p className="pixel-label m-auto text-xl text-muted-foreground">{t.ui.common.loading}</p>;
}
