"use client";

import { Globe } from "pixelarticons/react";
import { useI18n } from "@/i18n/client";
import { LOCALE_COOKIE, localePath, locales, splitLocale, type Locale } from "@/i18n/config";
import { hardNavigate } from "@/lib/navigation";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

/** Shows the current language, or only the globe on phones. */
export function LanguageSwitcher() {
  const { locale, t } = useI18n();

  function change(next: Locale | null) {
    if (!next || next === locale) return;
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    // A full load, because the language and direction of the whole document change.
    const { pathname, search } = window.location;
    hardNavigate(localePath(next, splitLocale(pathname).path) + search);
  }

  return (
    <Select value={locale} onValueChange={change} modal={false}>
      <SelectTrigger
        aria-label={t.ui.header.language}
        className="max-sm:size-10 max-sm:justify-center max-sm:px-0 max-sm:*:data-[slot=select-icon]:hidden"
      >
        <Globe aria-hidden />
        <SelectValue className="max-sm:hidden">{locales[locale].name}</SelectValue>
      </SelectTrigger>
      <SelectContent align="end" alignItemWithTrigger={false} sideOffset={8}>
        {(Object.keys(locales) as Locale[]).map((id) => (
          <SelectItem
            key={id}
            value={id}
            lang={locales[id].tag}
            className={locales[id].dir === "rtl" ? "font-(family-name:--font-plex-arabic)" : undefined}
          >
            {locales[id].name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
