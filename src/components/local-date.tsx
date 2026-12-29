"use client";

import { useSyncExternalStore } from "react";
import { useI18n } from "@/i18n/client";
import { formatDate } from "@/i18n/format";

const noSubscription = () => () => {};

/** UTC while rendering on the server, then the visitor's own time zone. */
export function useTimeZone(): string {
  return useSyncExternalStore(
    noSubscription,
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    () => "UTC",
  );
}

export function LocalDate({ date }: { date: Date }) {
  const { locale } = useI18n();
  return <time dateTime={date.toISOString()}>{formatDate(locale, date, useTimeZone())}</time>;
}
