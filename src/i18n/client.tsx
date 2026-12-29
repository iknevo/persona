"use client";

import { createContext, use, type ReactNode } from "react";
import { localePath, locales, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

// Only what client components need: questions and characters stay on the server.
type ClientDictionary = Pick<Dictionary, "ui" | "traits">;

const I18nContext = createContext<{ locale: Locale; t: ClientDictionary } | null>(null);

export function I18nProvider({
  locale,
  t,
  children,
}: {
  locale: Locale;
  t: ClientDictionary;
  children: ReactNode;
}) {
  return <I18nContext value={{ locale, t }}>{children}</I18nContext>;
}

export function useI18n() {
  const value = use(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  const { locale, t } = value;
  return {
    locale,
    t,
    rtl: locales[locale].dir === "rtl",
    href: (path: string) => localePath(locale, path),
  };
}
