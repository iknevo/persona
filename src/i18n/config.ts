/** `tag` is the standard language tag, used for <html lang>, dates and numbers. */
export const locales = {
  en: { name: "English", tag: "en", dir: "ltr" },
  ar: { name: "العربية الفصحى", tag: "ar", dir: "rtl" },
  // Browsers and screen readers know "ar-EG" better than "arz", the code for the dialect itself.
  arz: { name: "العربية المصرية", tag: "ar-EG", dir: "rtl" },
} as const;

export type Locale = keyof typeof locales;

export const defaultLocale: Locale = "en";

/** Remembers the visitor's choice, so addresses without a language open in it. */
export const LOCALE_COOKIE = "lang";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && Object.hasOwn(locales, value);
}

/** Splits "/ar/test" into its language and "/test". The default language has no prefix. */
export function splitLocale(pathname: string): { locale: Locale | null; path: string } {
  const [, first, ...rest] = pathname.split("/");
  return isLocale(first) ? { locale: first, path: `/${rest.join("/")}` } : { locale: null, path: pathname };
}

/** The address of a page in a language: "/test" is "/test" in English and "/ar/test" in Arabic. */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
