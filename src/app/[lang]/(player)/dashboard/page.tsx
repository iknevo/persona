import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { HistoryCharts } from "@/components/history-charts";
import { Loading } from "@/components/loading";
import { LocalDate } from "@/components/local-date";
import { Sprite } from "@/components/pixel/sprite";
import { PixelWindow } from "@/components/pixel/window";
import { buttonVariants } from "@/components/ui/button";
import { fill, formatPercent } from "@/i18n/format";
import { getI18n } from "@/i18n/server";
import { PAIRS } from "@/lib/test/questions";
import { share } from "@/lib/test/scoring";
import { listAttempts } from "@/server/attempts";
import { requireUser } from "@/server/session";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.ui.dashboard.title };
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  const { locale, t, href } = await getI18n();
  const text = t.ui.dashboard;
  const user = await requireUser("/dashboard");
  const attempts = await listAttempts(user.id);

  if (attempts.length === 0) {
    return (
      <div className="m-auto space-y-6 text-center">
        <Sprite type="INTP" className="mx-auto size-32 animate-hop" />
        <h1 className="pixel-heading text-5xl">{text.emptyHeading}</h1>
        <p className="text-lg text-muted-foreground">{text.emptyBody}</p>
        <Link href={href("/test")} className={buttonVariants({ size: "lg" })}>
          {t.ui.home.start}
        </Link>
      </div>
    );
  }

  const latest = attempts[0];

  return (
    <div className="space-y-10">
      <header className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <Sprite type={latest.type} className="size-20 shrink-0" />
          <div>
            <h1 className="pixel-heading text-4xl sm:text-5xl">{fill(text.greeting, { name: user.name })}</h1>
            <p className="text-lg text-muted-foreground">
              {fill(text.current, { type: latest.type, name: t.characters[latest.type].name })}
            </p>
          </div>
        </div>
        <Link href={href("/test")} className={buttonVariants()}>
          {t.ui.result.again}
        </Link>
      </header>

      <PixelWindow title={text.window}>
        {attempts.length === 1 ? (
          <p className="py-6 text-center text-lg text-pretty text-muted-foreground">
            {text.firstPoint}
          </p>
        ) : (
          <HistoryCharts
            points={attempts
              .map(({ createdAt, type, totals }) => ({ time: createdAt.getTime(), type, totals }))
              .reverse()}
          />
        )}
      </PixelWindow>

      <section className="space-y-4">
        <h2 className="pixel-heading text-3xl">{text.attempts}</h2>
        <ul className="grid gap-4">
          {attempts.map((attempt) => (
            <li key={attempt.id}>
              <Link
                href={href(`/results/${attempt.id}`)}
                className="pixel-press flex items-center gap-4 border-2 border-pixel-shadow bg-card p-3 text-card-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <Sprite type={attempt.type} className="size-14 shrink-0" />
                <span className="flex-1">
                  <span className="pixel-heading block text-2xl">
                    {attempt.type} {t.characters[attempt.type].name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    <LocalDate date={attempt.createdAt} />
                  </span>
                </span>
                <span className="grid grid-cols-2 gap-x-4 text-sm tabular-nums sm:grid-cols-4">
                  {PAIRS.map(([left, right]) => {
                    const pole = attempt.totals[left] > attempt.totals[right] ? left : right;
                    return (
                      <span key={left}>
                        {pole} {formatPercent(locale, share(attempt.totals, pole))}
                      </span>
                    );
                  })}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
