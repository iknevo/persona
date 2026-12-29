import type { Pole } from "@/lib/test/questions";
import type { Dictionary } from "./dictionaries/en";
import type { Locale } from "./config";

const formats = {
  en: { tag: "en", dateStyle: "medium" },
  // Egypt's conventions for both: Arabic-Indic digits and month names such as "ديسمبر".
  ar: { tag: "ar-EG", dateStyle: "long" },
  arz: { tag: "ar-EG", dateStyle: "long" },
} as const;

/** Fills "{name}" placeholders. */
export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (placeholder, key) => values[key] ?? placeholder);
}

export function formatNumber(locale: Locale, value: number): string {
  return new Intl.NumberFormat(formats[locale].tag).format(value);
}

/** `value` is from 0 to 100. */
export function formatPercent(locale: Locale, value: number): string {
  return new Intl.NumberFormat(formats[locale].tag, { style: "percent" }).format(value / 100);
}

export function formatDate(locale: Locale, date: Date | number, timeZone: string): string {
  const { tag, dateStyle } = formats[locale];
  const text = new Intl.DateTimeFormat(tag, { dateStyle, timeZone }).format(date);
  // Some browsers and runtimes put an Arabic comma before the year and others do not. Dropping it
  // keeps the date the same everywhere, including between the server and the browser.
  return text.replace("،", "");
}

/** A side's name. Arabic adds its letter, since "ENTJ" does not explain itself there. */
export function poleName(t: Pick<Dictionary, "ui" | "traits">, pole: Pole): string {
  return fill(t.ui.common.pole, { name: t.traits[pole].name, pole });
}
