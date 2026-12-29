import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Loading } from "@/components/loading";
import { LocalDate } from "@/components/local-date";
import { Sprite } from "@/components/pixel/sprite";
import { PixelWindow } from "@/components/pixel/window";
import { buttonVariants } from "@/components/ui/button";
import { characters } from "@/lib/test/characters";
import { PAIRS, type Pole } from "@/lib/test/questions";
import { share, type Totals } from "@/lib/test/scoring";
import { traits } from "@/lib/test/traits";
import { cn } from "@/lib/utils";
import { getAttempt } from "@/server/attempts";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Your result" };

export default function ResultPage({ params }: PageProps<"/results/[id]">) {
  return (
    <Suspense fallback={<Loading />}>
      <Result params={params} />
    </Suspense>
  );
}

async function Result({ params }: Pick<PageProps<"/results/[id]">, "params">) {
  const { id } = await params;
  const user = await requireUser(`/results/${id}`);
  const attempt = await getAttempt(user.id, id);
  if (!attempt) notFound();
  const character = characters[attempt.type];

  return (
    <div className="space-y-10">
      <header className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
        <Sprite type={attempt.type} className="size-40 shrink-0 animate-hop sm:size-48" />
        <div className="space-y-3">
          <p className="pixel-label text-lg text-muted-foreground">
            <LocalDate date={attempt.createdAt} />
          </p>
          <h1 className="pixel-heading text-6xl">
            {attempt.type} <span className="block text-4xl">{character.name}</span>
          </h1>
          <p className="max-w-xl text-lg text-pretty">{character.blurb}</p>
        </div>
      </header>

      <PixelWindow title="stats.txt" className="space-y-8">
        {PAIRS.map((pair) => (
          <PairResult key={pair[0]} pair={pair} totals={attempt.totals} />
        ))}
      </PixelWindow>

      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>
          See my history
        </Link>
        <Link href="/test" className={buttonVariants({ size: "lg", variant: "outline" })}>
          Take it again
        </Link>
      </div>
    </div>
  );
}

/** One block per question in the pair, filled from the left for the first side. */
function PairResult({ pair, totals }: { pair: readonly [Pole, Pole]; totals: Totals }) {
  const [left, right] = pair;
  const winner = totals[left] > totals[right] ? left : right;
  const count = totals[left] + totals[right];

  return (
    <section className="space-y-2">
      <div className="flex justify-between gap-4">
        {pair.map((pole) => (
          <p
            key={pole}
            className={cn("pixel-label text-xl", pole !== winner && "text-muted-foreground")}
          >
            {traits[pole].name} {share(totals, pole)}%
          </p>
        ))}
      </div>
      <div aria-hidden className="flex gap-0.5 border-2 border-pixel-shadow bg-pixel-shadow">
        {Array.from({ length: count }, (_, i) => {
          const pole = i < totals[left] ? left : right;
          return (
            <span key={i} className={cn("h-5 flex-1", pole === winner ? "bg-accent" : "bg-muted")} />
          );
        })}
      </div>
      <p className="text-base text-pretty">
        <strong>{traits[winner].name}:</strong> {traits[winner].description}
      </p>
    </section>
  );
}
