import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale, localePath } from "./config";
import { dictionaries } from "./dictionaries";

/** The current page's language, its text, and a helper for links that stay in that language. */
export async function getI18n() {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  return {
    locale,
    t: dictionaries[locale],
    href: (path: string) => localePath(locale, path),
  };
}
