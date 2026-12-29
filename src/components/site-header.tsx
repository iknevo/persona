import Link from "next/link";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import { getI18n } from "@/i18n/server";
import { site } from "@/lib/site";
import { getLatestAttempt } from "@/server/attempts";
import { getCurrentUser } from "@/server/session";
import { SoundToggle, ThemeToggle } from "./header-controls";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./pixel/logo";
import { UserMenu } from "./user-menu";

export async function SiteHeader() {
  const { t, href } = await getI18n();
  return (
    <header className="border-b-2 border-pixel-shadow">
      <nav
        aria-label={t.ui.header.nav}
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 px-4"
      >
        <Link href={href("/")} className="pixel-label flex items-center gap-2 text-xl outline-offset-4">
          <Logo className="size-6" />
          <span className="max-sm:sr-only">{site.name}</span>
        </Link>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <SoundToggle />
          <ThemeToggle />
          <Suspense fallback={null}>
            <Account />
          </Suspense>
        </div>
      </nav>
    </header>
  );
}

async function Account() {
  const { t, href } = await getI18n();
  const user = await getCurrentUser();
  if (!user) {
    return (
      <Link href={href("/sign-in")} className={buttonVariants()}>
        {t.ui.header.signIn}
      </Link>
    );
  }
  const latest = user.deletedAt ? null : await getLatestAttempt(user.id);
  return (
    <UserMenu
      userId={user.id}
      name={user.name}
      email={user.email}
      deleted={user.deletedAt !== null}
      latest={latest && { id: latest.id, type: latest.type }}
    />
  );
}
