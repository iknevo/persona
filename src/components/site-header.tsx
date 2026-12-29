import Link from "next/link";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { getCurrentUser } from "@/server/session";
import { SignOutButton, SoundToggle, ThemeToggle } from "./header-controls";
import { Logo } from "./pixel/logo";

export function SiteHeader() {
  return (
    <header className="border-b-2 border-pixel-shadow">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 px-4"
      >
        <Link href="/" className="pixel-label flex items-center gap-2 text-xl outline-offset-4">
          <Logo className="size-6" />
          <span className="max-sm:sr-only">{site.name}</span>
        </Link>
        <div className="flex items-center gap-2">
          <Suspense fallback={null}>
            <AccountLinks />
          </Suspense>
          <SoundToggle />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

async function AccountLinks() {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <Link href="/sign-in" className={buttonVariants()}>
        Sign in
      </Link>
    );
  }
  return (
    <>
      <Link href="/dashboard" className={buttonVariants({ variant: "ghost" })}>
        My results
      </Link>
      <SignOutButton />
    </>
  );
}
