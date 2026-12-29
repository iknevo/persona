import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { getI18n } from "@/i18n/server";

export default async function NotFound() {
  const { t, href } = await getI18n();
  return (
    <div className="m-auto space-y-6 text-center">
      <h1 className="pixel-heading text-7xl">{t.ui.notFound.heading}</h1>
      <p className="text-lg text-muted-foreground">{t.ui.notFound.body}</p>
      <Link href={href("/")} className={buttonVariants({ size: "lg" })}>
        {t.ui.notFound.action}
      </Link>
    </div>
  );
}
