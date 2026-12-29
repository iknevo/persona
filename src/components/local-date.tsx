"use client";

import { useSyncExternalStore } from "react";

const noSubscription = () => () => {};

/** UTC while rendering on the server, then the visitor's own time zone. */
export function useTimeZone(): string {
  return useSyncExternalStore(
    noSubscription,
    () => Intl.DateTimeFormat().resolvedOptions().timeZone,
    () => "UTC",
  );
}

export function formatDate(date: Date | number, timeZone: string): string {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone }).format(date);
}

export function LocalDate({ date }: { date: Date }) {
  return <time dateTime={date.toISOString()}>{formatDate(date, useTimeZone())}</time>;
}
