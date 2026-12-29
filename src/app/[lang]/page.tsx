import type { Metadata } from "next";
import Link from "next/link";
import { Play } from "pixelarticons/react";
import { Sprite } from "@/components/pixel/sprite";
import { PixelWindow } from "@/components/pixel/window";
import { buttonVariants } from "@/components/ui/button";
import { localePath, locales, type Locale } from "@/i18n/config";
import { formatNumber } from "@/i18n/format";
import { getI18n } from "@/i18n/server";
import { site } from "@/lib/site";
import { characters } from "@/lib/test/characters";
import { PAIRS, questions } from "@/lib/test/questions";

/** Tells search engines that the three versions are translations of each other. */
export async function generateMetadata(): Promise<Metadata> {
  const { href } = await getI18n();
  const languages = Object.entries(locales).map(([id, { tag }]) => [
    tag,
    localePath(id as Locale, "/"),
  ]);
  return { alternates: { canonical: href("/"), languages: Object.fromEntries(languages) } };
}

export default async function HomePage() {
  const { locale, t, href } = await getI18n();
  const { home } = t.ui;
  const stats = [
    [questions.length, home.statQuestions],
    [PAIRS.length, home.statSides],
    [Object.keys(characters).length, home.statCharacters],
  ] as const;

  return (
    <div className="m-auto flex flex-col items-center gap-8 text-center">
      <div aria-hidden className="flex items-end gap-3">
        <Sprite type="ENFP" className="size-16 sm:size-20" />
        <Sprite type="INTJ" className="size-24 animate-hop sm:size-32" />
        <Sprite type="ISFP" className="size-16 sm:size-20" />
      </div>
      <div className="space-y-4">
        <h1 className="pixel-heading text-7xl">{site.name}</h1>
        <p className="mx-auto max-w-lg text-lg text-pretty text-muted-foreground">{home.tagline}</p>
      </div>
      <PixelWindow title={home.window}>
        <dl className="flex gap-8 sm:gap-14">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="pixel-label text-muted-foreground">{label}</dt>
              <dd className="pixel-heading text-4xl">{formatNumber(locale, value)}</dd>
            </div>
          ))}
        </dl>
      </PixelWindow>
      <Link href={href("/test")} className={buttonVariants({ size: "lg" })}>
        <Play aria-hidden className="rtl:-scale-x-100" /> {home.start}
      </Link>
      <p className="max-w-md text-sm text-pretty text-muted-foreground">{home.note}</p>
    </div>
  );
}
