import { Play } from "pixelarticons/react";
import Link from "next/link";
import { Sprite } from "@/components/pixel/sprite";
import { PixelWindow } from "@/components/pixel/window";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";
import { characters } from "@/lib/test/characters";
import { questions } from "@/lib/test/questions";

const stats = [
  [questions.length, "Questions"],
  [4, "Sides of you"],
  [Object.keys(characters).length, "Characters"],
] as const;

export default function HomePage() {
  return (
    <div className="m-auto flex flex-col items-center gap-8 text-center">
      <div aria-hidden className="flex items-end gap-3">
        <Sprite type="ENFP" className="size-16 sm:size-20" />
        <Sprite type="INTJ" className="size-24 animate-hop sm:size-32" />
        <Sprite type="ISFP" className="size-16 sm:size-20" />
      </div>
      <div className="space-y-4">
        <h1 className="pixel-heading text-7xl">{site.name}</h1>
        <p className="mx-auto max-w-lg text-lg text-pretty text-muted-foreground">{site.tagline}</p>
      </div>
      <PixelWindow title="player.info">
        <dl className="flex gap-8 sm:gap-14">
          {stats.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="pixel-label text-muted-foreground">{label}</dt>
              <dd className="pixel-heading text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </PixelWindow>
      <Link href="/test" className={buttonVariants({ size: "lg" })}>
        <Play aria-hidden /> Press start
      </Link>
      <p className="max-w-md text-sm text-pretty text-muted-foreground">
        Come back every few months and see how you change. This is for fun and self-reflection, not a
        clinical or hiring tool.
      </p>
    </div>
  );
}
