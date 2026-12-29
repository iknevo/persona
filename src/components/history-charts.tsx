"use client";

import { CartesianGrid, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts";
import { useI18n } from "@/i18n/client";
import { fill, formatDate, formatPercent, poleName } from "@/i18n/format";
import { PAIRS, type Pole } from "@/lib/test/questions";
import { share, type Totals } from "@/lib/test/scoring";
import { useTimeZone } from "./local-date";
import { ChartContainer, ChartTooltip } from "./ui/chart";

export type HistoryPoint = { time: number; type: string; totals: Totals };

/** One chart per pair, all on the same timeline. `points` must be oldest first. */
export function HistoryCharts({ points }: { points: HistoryPoint[] }) {
  return (
    <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
      {PAIRS.map((pair) => (
        <PairChart key={pair[0]} pair={pair} points={points} />
      ))}
    </div>
  );
}

function PairChart({ pair, points }: { pair: readonly [Pole, Pole]; points: HistoryPoint[] }) {
  const { locale, t, rtl } = useI18n();
  const timeZone = useTimeZone();
  const [top, bottom] = pair;
  const data = points.map(({ time, totals }) => ({ time, value: share(totals, top) }));
  const first = data[0];
  const last = data[data.length - 1];

  return (
    <figure className="space-y-3">
      <figcaption>
        <h3 className="pixel-heading text-2xl">
          {poleName(t, top)} / {poleName(t, bottom)}
        </h3>
        <p className="text-sm text-muted-foreground">
          {fill(t.ui.dashboard.change, {
            name: t.traits[top].name,
            first: formatPercent(locale, first.value),
            last: formatPercent(locale, last.value),
          })}
        </p>
      </figcaption>
      {/* In Arabic, time runs right to left. The chart is mirrored through its axes instead of
          CSS, because SVG text anchors also flip when the direction does. */}
      <ChartContainer
        dir="ltr"
        config={{ value: { color: "var(--primary)" } }}
        className="aspect-auto h-44 w-full"
      >
        <LineChart
          data={data}
          margin={{ top: 8, right: rtl ? 0 : 12, bottom: 0, left: rtl ? 12 : 0 }}
        >
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="time"
            type="number"
            reversed={rtl}
            domain={["dataMin", "dataMax"]}
            ticks={[first.time, last.time]}
            interval={0}
            tickLine={false}
            axisLine={false}
            tick={({ x, y, payload, index }) => (
              <text
                x={x}
                y={Number(y) + 12}
                textAnchor={(index === 0) !== rtl ? "start" : "end"}
                fill="var(--muted-foreground)"
              >
                {formatDate(locale, payload.value, timeZone)}
              </text>
            )}
          />
          <YAxis
            orientation={rtl ? "right" : "left"}
            domain={[0, 100]}
            ticks={[0, 50, 100]}
            width={36}
            tick={{ fill: "var(--muted-foreground)" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => (value === 100 ? top : value === 0 ? bottom : formatPercent(locale, 50))}
          />
          {/* Crossing this line is what flips the letter. */}
          <ReferenceLine y={50} stroke="var(--muted-foreground)" strokeDasharray="4 4" />
          <ChartTooltip
            cursor={{ stroke: "var(--muted-foreground)" }}
            content={({ active, payload }) => {
              const point = active && payload?.[0]?.payload;
              if (!point) return null;
              return (
                <div
                  dir={rtl ? "rtl" : "ltr"}
                  className="border-2 border-pixel-shadow bg-popover px-3 py-2 text-sm text-popover-foreground">
                  <p className="text-muted-foreground">{formatDate(locale, point.time, timeZone)}</p>
                  <p className="font-medium">
                    {t.traits[top].name} {formatPercent(locale, point.value)}
                  </p>
                  <p className="font-medium">
                    {t.traits[bottom].name} {formatPercent(locale, 100 - point.value)}
                  </p>
                </div>
              );
            }}
          />
          <Line
            dataKey="value"
            type="stepAfter"
            stroke="var(--color-value)"
            strokeWidth={2}
            isAnimationActive={false}
            dot={({ key, cx, cy }) => <SquareMark key={key} cx={cx} cy={cy} size={8} />}
            activeDot={({ cx, cy }) => <SquareMark cx={cx} cy={cy} size={12} />}
          />
        </LineChart>
      </ChartContainer>
    </figure>
  );
}

function SquareMark({ cx, cy, size }: { cx?: number; cy?: number; size: number }) {
  if (cx === undefined || cy === undefined) return null;
  return (
    <rect
      x={cx - size / 2}
      y={cy - size / 2}
      width={size}
      height={size}
      fill="var(--color-value)"
      stroke="var(--card)"
      strokeWidth={2}
      paintOrder="stroke"
      shapeRendering="crispEdges"
    />
  );
}
