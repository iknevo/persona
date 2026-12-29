import Link from "next/link";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import { getI18n } from "@/i18n/server";
import { site } from "@/lib/site";
import { getCurrentUser } from "@/server/session";
import { SignOutButton, SoundToggle, ThemeToggle } from "./header-controls";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./pixel/logo";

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
          <Suspense fallback={null}>
            <AccountLinks />
          </Suspense>
          <LanguageSwitcher />
          <SoundToggle />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

async function AccountLinks() {
  const { t, href } = await getI18n();
  const user = await getCurrentUser();
  if (!user) {
    return (
      <Link href={href("/sign-in")} className={buttonVariants()}>
        {t.ui.header.signIn}
      </Link>
    );
  }
  return (
    <>
      <Link href={href("/dashboard")} className={buttonVariants({ variant: "ghost" })}>
        {t.ui.header.results}
      </Link>
      <SignOutButton />
    </>
  );
}
