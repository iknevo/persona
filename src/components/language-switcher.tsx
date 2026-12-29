"use client";

import { Globe } from "pixelarticons/react";
import { useI18n } from "@/i18n/client";
import { isLocale, LOCALE_COOKIE, localePath, locales, splitLocale } from "@/i18n/config";
import { hardNavigate } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";

/** A native select, invisible over the icon, so it works with keyboards and phone pickers. */
export function LanguageSwitcher() {
  const { locale, t } = useI18n();

  function change(next: string) {
    if (!isLocale(next)) return;
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    // A full load, because the language and direction of the whole document change.
    const { pathname, search } = window.location;
    hardNavigate(localePath(next, splitLocale(pathname).path) + search);
  }

  return (
    <div
      className={cn(
        buttonVariants({ variant: "outline", size: "icon" }),
        "relative has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
      )}
    >
      <Globe aria-hidden />
      <select
        aria-label={t.ui.header.language}
        value={locale}
        onChange={(event) => change(event.target.value)}
        className="absolute inset-0 cursor-pointer bg-popover font-sans text-base text-popover-foreground opacity-0"
      >
        {Object.entries(locales).map(([id, { name, tag }]) => (
          <option key={id} value={id} lang={tag}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
}
