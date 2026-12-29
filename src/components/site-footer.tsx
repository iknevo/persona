import Link from "next/link";
import { getI18n } from "@/i18n/server";

export async function SiteFooter() {
  const { t, href } = await getI18n();
  return (
    <footer className="mx-auto w-full max-w-4xl px-4 py-6 text-center text-sm text-muted-foreground">
      <Link href={href("/privacy")} className="underline underline-offset-4 hover:text-foreground">
        {t.ui.common.privacy}
      </Link>
    </footer>
  );
}
