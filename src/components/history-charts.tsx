"use client";

import { CartesianGrid, Line, LineChart, ReferenceLine, XAxis, YAxis } from "recharts";
import { PAIRS, type Pole } from "@/lib/test/questions";
import { share, type Totals } from "@/lib/test/scoring";
import { traits } from "@/lib/test/traits";
import { formatDate, useTimeZone } from "./local-date";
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
  const timeZone = useTimeZone();
  const [top, bottom] = pair;
  const data = points.map(({ time, totals }) => ({ time, value: share(totals, top) }));
  const first = data[0];
  const last = data[data.length - 1];

  return (
    <figure className="space-y-3">
      <figcaption>
        <h3 className="pixel-heading text-2xl">
          {traits[top].name} / {traits[bottom].name}
        </h3>
        <p className="text-sm text-muted-foreground">
          {traits[top].name} {first.value}% at first, {last.value}% now
        </p>
      </figcaption>
      <ChartContainer config={{ value: { color: "var(--primary)" } }} className="aspect-auto h-44 w-full">
        <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="time"
            type="number"
            domain={["dataMin", "dataMax"]}
            ticks={[first.time, last.time]}
            interval={0}
            tickLine={false}
            axisLine={false}
            tick={({ x, y, payload, index }) => (
              <text
                x={x}
                y={Number(y) + 12}
                textAnchor={index === 0 ? "start" : "end"}
                fill="var(--muted-foreground)"
              >
                {formatDate(payload.value, timeZone)}
              </text>
            )}
          />
          <YAxis
            domain={[0, 100]}
            ticks={[0, 50, 100]}
            width={36}
            tick={{ fill: "var(--muted-foreground)" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => (value === 100 ? top : value === 0 ? bottom : "50%")}
          />
          {/* Crossing this line is what flips the letter. */}
          <ReferenceLine y={50} stroke="var(--muted-foreground)" strokeDasharray="4 4" />
          <ChartTooltip
            cursor={{ stroke: "var(--muted-foreground)" }}
            content={({ active, payload }) => {
              const point = active && payload?.[0]?.payload;
              if (!point) return null;
              return (
                <div className="border-2 border-pixel-shadow bg-popover px-3 py-2 text-sm text-popover-foreground">
                  <p className="text-muted-foreground">{formatDate(point.time, timeZone)}</p>
                  <p className="font-medium">
                    {traits[top].name} {point.value}%
                  </p>
                  <p className="font-medium">
                    {traits[bottom].name} {100 - point.value}%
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
