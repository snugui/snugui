"use client"

import * as React from "react"

import { Card } from "@/components/snug/card"
import { TrendBadge, describeChange } from "@/components/snug/trend-badge"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/snug/tabs"
import {
  useCursor,
  useGlide,
  useWidth,
} from "@/components/snug/hooks/use-chart"
import {
  drawPath,
  formatTick,
  formatValue,
  roundTicks,
  sampleCurve,
  type ValueFormat,
} from "@/components/snug/lib/chart"
import { AnimatedText } from "@/components/snug/animated-number"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"
import { useLocale } from "@/components/snug/locale-provider"

type AreaChartPoint = {
  /** Short label under the chart, e.g. "Apr 1". */
  label: string
  /** Longer label for the hover card, e.g. "Apr 1 – 7". */
  detail?: string
  value: number
  /** The same point in the period before. Leave out when there is none. */
  previous?: number
  /** What the value is made of, e.g. desktop and mobile. */
  parts?: { name: string; value: number }[]
}

type AreaChartPeriod = {
  /** Shown on the switch, e.g. "3 months". */
  label: string
  /** What it is compared with, e.g. "the 3 months before". */
  comparedTo?: string
  points: AreaChartPoint[]
}

type AreaChartProps = Omit<React.ComponentProps<"div">, "title"> & {
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  title: string
  periods: AreaChartPeriod[]
  format?: ValueFormat
  currency?: string
  /** How the big number is worked out. Use "average" or "last" for rates. */
  summary?: "sum" | "average" | "last"
  /** Turn on for figures like refunds, where going down is good. */
  lowerIsBetter?: boolean
  /** Any CSS color. The line fades from the soft one to the full one. */
  color?: string
  softColor?: string
  loading?: boolean
  emptyTitle?: string
  emptyText?: string
}

const HEIGHT = 232
const TOP = 20
const RIGHT = 14
const PITCH = 8
const BAR = 3
const SAMPLES = 201
const HOVER_CARD = { width: 188, height: 168 }

function summarize(values: number[], summary: AreaChartProps["summary"]) {
  if (summary === "last") return values[values.length - 1] ?? 0
  const sum = values.reduce((all, value) => all + value, 0)
  return summary === "average" ? sum / values.length : sum
}

/** Quiet bars that hold the chart's place while it loads or has no data. */
function PlaceholderBars({ loading }: { loading: boolean }) {
  const [ref, width] = useWidth()
  return (
    <div
      ref={ref}
      aria-hidden
      className={cn(
        "absolute inset-0 text-foreground",
        loading && "animate-pulse motion-reduce:animate-none"
      )}
    >
      <svg width={width} height={HEIGHT} className="absolute start-0 top-0">
        <defs>
          <linearGradient id="placeholder-bars" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.12" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        {Array.from({ length: Math.floor(width / PITCH) }, (_, i) => {
          const wave = Math.sin(i * 0.09) * 26 + Math.sin(i * 0.04) * 18
          const y =
            HEIGHT * (loading ? 0.42 : 0.78) - wave * (loading ? 1 : 0.4)
          return (
            <rect
              key={i}
              x={i * PITCH}
              y={y}
              width={BAR}
              height={HEIGHT - y}
              rx={BAR / 2}
              fill="url(#placeholder-bars)"
            />
          )
        })}
      </svg>
    </div>
  )
}

function TrendPlot({
  title,
  points,
  format,
  currency,
  lowerIsBetter,
}: {
  title: string
  points: AreaChartPoint[]
  format: ValueFormat
  currency: string
  lowerIsBetter: boolean
}) {
  const { locale } = useLocale()
  const id = React.useId()
  const [ref, width] = useWidth()
  const { active, setActive, keyboard } = useCursor(points.length)

  const last = points.length - 1
  const alone = last === 0
  const compared = points.every((point) => point.previous !== undefined)

  const { ticks, target } = React.useMemo(() => {
    const now = points.map((point) => point.value)
    const before = points.map((point) => point.previous ?? 0)
    const all = compared ? [...now, ...before] : now
    // Bars that stand alone must start at zero. Lines that are compared can
    // zoom in, with the scale shown.
    const ticks = roundTicks(
      compared ? Math.min(...all) : Math.min(0, ...all),
      compared ? Math.max(...all) : Math.max(0, ...all)
    )
    const [low, high] = [ticks[0], ticks[ticks.length - 1]]
    // Kept as 0 to 1 so one period can glide into another with its own scale.
    const scale = (values: number[]) =>
      sampleCurve(values, SAMPLES).map((value) =>
        Math.min(1, Math.max(0, (value - low!) / (high! - low!)))
      )
    return {
      ticks,
      target: [...scale(now), ...scale(compared ? before : now.map(() => 0))],
    }
  }, [points, compared])
  const shape = useGlide(target)

  const labels = ticks.map((tick) => formatTick(tick, format, currency, locale))
  // Half pixels put the bars exactly on the pixel grid, so all look equally sharp.
  const left = Math.max(...labels.map((label) => label.length)) * 7 + 22.5
  const span = Math.max(1, width - RIGHT - 1 - Math.floor(left))
  const toX = (index: number) =>
    alone ? left + Math.round(span / 2) : left + (index / last) * span

  const read = (offset: number, x: number) => {
    const at = Math.min(1, Math.max(0, (x - left) / span)) * (SAMPLES - 1)
    const i = Math.min(SAMPLES - 2, Math.floor(at))
    const share =
      shape[offset + i]! +
      (shape[offset + i + 1]! - shape[offset + i]!) * (at - i)
    return HEIGHT - 6 - share * (HEIGHT - 6 - TOP)
  }
  const nowY = (x: number) => read(0, x)
  const thenY = (x: number) => read(SAMPLES, x)

  const shown = active ?? last
  const point = points[shown]
  const pointX = toX(shown)
  const pointY = nowY(pointX)

  // On a slope, a fixed gap looks pinched. This keeps it even along the curve.
  const evenGap = (curveY: (x: number) => number, x: number) =>
    6 * Math.hypot(1, (curveY(x + 1) - curveY(x - 1)) / 2)

  // Counted from the right, so the newest bar always sits under the end point.
  const bars = Array.from(
    { length: alone ? 5 : Math.floor(span / PITCH) + 1 },
    (_, index) => {
      const x = alone
        ? toX(0) + (index - 2) * PITCH
        : left + span - index * PITCH
      const [now, then] = [nowY(x), thenY(x)]
      const behind = now > then
      // Where the two lines run close, the gaps shrink so the bars stay whole.
      const room = Math.abs(then - now)
      const gaps = [evenGap(nowY, x), compared ? evenGap(thenY, x) : 0]
      const fit = Math.min(1, (room * 0.5) / (gaps[0]! + gaps[1]!))
      const [nowGap, thenGap] = gaps.map((gap) => gap * fit)
      return {
        x,
        good: compared ? behind === lowerIsBetter : !behind,
        behind,
        along: alone ? 1 : (x - left) / span,
        y: behind ? then + thenGap! : now + nowGap!,
        height: room - nowGap! - thenGap!,
        // Starts under whichever line is lower: what both periods share.
        baseY: Math.max(now, then) + (behind ? nowGap! : thenGap!),
      }
    }
  )

  const steps = Math.ceil(span / 2)
  const draw = (curveY: (x: number) => number) =>
    drawPath(
      Array.from({ length: steps + 1 }, (_, index) => {
        const x = left + (index / steps) * span
        return [x, curveY(x)]
      })
    )

  // Sits beside the point, on whichever side has room. On narrow screens
  // neither side does, so it goes above and never hides what you touch.
  const narrow = width < 2 * (HOVER_CARD.width + 22) + left
  const besideX =
    pointX > width / 2 ? pointX - HOVER_CARD.width - 22 : pointX + 22
  const cardX = Math.round(
    Math.min(
      width - HOVER_CARD.width,
      Math.max(0, narrow ? pointX - HOVER_CARD.width / 2 : besideX)
    )
  )
  const cardY = Math.round(
    narrow
      ? pointY - HOVER_CARD.height - 20
      : Math.min(HEIGHT - HOVER_CARD.height + 16, pointY - 40)
  )
  const labelEvery = Math.max(
    1,
    Math.ceil(points.length / Math.max(2, span / 92))
  )

  function handlePointer(event: React.PointerEvent<HTMLDivElement>) {
    const x = event.clientX - event.currentTarget.getBoundingClientRect().left
    const index = Math.round(((x - left) / span) * last)
    setActive(Math.min(last, Math.max(0, index)))
  }

  return (
    <div
      ref={ref}
      role="group"
      aria-label={`${title} over time. Use the left and right arrow keys to read each point.`}
      {...keyboard}
      onPointerMove={handlePointer}
      onPointerDown={handlePointer}
      onPointerLeave={() => setActive(null)}
      className="relative touch-pan-y rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-card"
      style={{ height: HEIGHT + 32 }}
    >
      {width > 0 && (
        <>
          <svg
            aria-hidden
            data-part="line"
            width={width}
            height={HEIGHT + 32}
            className="absolute start-0 top-0 overflow-visible text-xs"
          >
            <defs>
              <linearGradient id={`${id}-good`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--trend)" stopOpacity="0.75" />
                <stop
                  offset={compared ? 1 : 0.8}
                  stopColor="var(--trend-soft)"
                  stopOpacity={compared ? 0.3 : 0}
                />
              </linearGradient>
              <linearGradient id={`${id}-bad`} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0"
                  stopColor="var(--negative-soft)"
                  stopOpacity="0.4"
                />
                <stop
                  offset="1"
                  stopColor="var(--negative-fill)"
                  stopOpacity="0.8"
                />
              </linearGradient>
              <linearGradient id={`${id}-base`} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0"
                  stopColor="var(--foreground)"
                  stopOpacity="0.13"
                />
                <stop
                  offset="1"
                  stopColor="var(--foreground)"
                  stopOpacity="0"
                />
              </linearGradient>
              <linearGradient
                id={`${id}-line`}
                gradientUnits="userSpaceOnUse"
                x1={left}
                y1="0"
                x2={left + span}
                y2="0"
              >
                <stop
                  offset="0"
                  stopColor="var(--trend-soft)"
                  stopOpacity="0.4"
                />
                <stop offset="0.4" stopColor="var(--trend-soft)" />
                <stop offset="1" stopColor="var(--trend)" />
              </linearGradient>
            </defs>

            {ticks.map((_, index) => (
              <text
                key={index}
                x="0"
                y={
                  HEIGHT - 6 - (index / (ticks.length - 1)) * (HEIGHT - 6 - TOP)
                }
                dy="4"
                className="fill-muted-foreground tabular-nums"
              >
                {labels[index]}
              </text>
            ))}

            {bars.map((bar, index) => {
              const later = active !== null && bar.x > pointX + PITCH / 2
              return (
                <React.Fragment key={index}>
                  {/* Pale grey is what you already had. It fades because the
                      scale may not start at zero. */}
                  {compared && (
                    <rect
                      x={bar.x - BAR / 2}
                      y={bar.baseY}
                      width={BAR}
                      height={Math.max(0, HEIGHT - bar.baseY)}
                      rx={BAR / 2}
                      fill={`url(#${id}-base)`}
                      opacity={later ? 0.4 : 1}
                      className="transition-opacity duration-150 motion-reduce:transition-none"
                    />
                  )}
                  {bar.height >= BAR && (
                    <rect
                      x={bar.x - BAR / 2}
                      y={bar.y}
                      width={BAR}
                      height={bar.height}
                      rx={BAR / 2}
                      fill={`url(#${id}-${bar.good ? "good" : "bad"})`}
                      opacity={later ? 0.2 : 0.4 + bar.along * 0.6}
                      className="transition-opacity duration-150 motion-reduce:transition-none"
                    />
                  )}
                </React.Fragment>
              )
            })}

            {!alone && compared && (
              <>
                <path
                  d={draw(thenY)}
                  fill="none"
                  stroke="var(--muted-foreground)"
                  strokeOpacity="0.7"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeDasharray="0.1 5"
                />
              </>
            )}
            {!alone && (
              <path
                d={draw(nowY)}
                fill="none"
                stroke={`url(#${id}-line)`}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {compared && active !== null && (
              <circle
                cx={pointX}
                cy={thenY(pointX)}
                r="4"
                fill="var(--card)"
                stroke="var(--muted-foreground)"
                strokeWidth="1.75"
              />
            )}
            <circle
              cx={pointX}
              cy={pointY}
              r="11"
              fill="var(--trend)"
              fillOpacity="0.16"
            />
            <circle
              cx={pointX}
              cy={pointY}
              r="5.5"
              fill="var(--trend)"
              stroke="var(--card)"
              strokeWidth="2"
            />

            {points.map((item, index) =>
              (last - index) % labelEvery === 0 ? (
                <text
                  key={index}
                  x={
                    index === last && !alone
                      ? width
                      : Math.max(left, toX(index))
                  }
                  y={HEIGHT + 28}
                  textAnchor={
                    alone
                      ? "middle"
                      : index === last
                        ? "end"
                        : toX(index) < left + 20
                          ? "start"
                          : "middle"
                  }
                  className={cn(
                    "fill-muted-foreground transition-colors",
                    index === active && "fill-foreground font-medium"
                  )}
                >
                  {item.label}
                </text>
              ) : null
            )}
          </svg>

          {active !== null && (
            <div
              data-snug="trend-hover-card"
              aria-live="polite"
              style={{
                width: HOVER_CARD.width,
                transform: `translate(${cardX}px, ${cardY}px)`,
              }}
              className="pointer-events-none absolute start-0 top-0 z-10 rounded-2xl bg-popover p-4 text-xs text-popover-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04),0_20px_40px_-12px_rgb(0_0_0/0.18)] ring-1 ring-foreground/6 transition-transform duration-200 ease-out motion-reduce:transition-none dark:bg-muted dark:ring-foreground/12"
            >
              <div className="text-muted-foreground">
                {point!.detail ?? point!.label}
              </div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <span className="text-2xl leading-none font-medium tracking-[-0.025em]">
                  {formatValue(point!.value, format, currency, locale)}
                </span>
                {point!.previous !== undefined && compared && (
                  <TrendBadge
                    change={describeChange({
                      locale,
                      value: point!.value,
                      previous: point!.previous,
                      comparedTo: "before",
                      format,
                      lowerIsBetter,
                    })}
                  />
                )}
              </div>
              {point!.previous !== undefined && compared && (
                <div className="mt-2 text-muted-foreground tabular-nums">
                  vs {formatValue(point!.previous, format, currency, locale)}{" "}
                  before
                </div>
              )}
              {!!point!.parts?.length && (
                <div className="mt-3.5 grid grid-cols-2 gap-3 border-t border-foreground/6 pt-3">
                  {point!.parts.map((part) => (
                    <div key={part.name} className="grid gap-1">
                      <span className="text-muted-foreground">{part.name}</span>
                      <span className="font-medium tabular-nums">
                        {formatValue(part.value, format, currency, locale)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}

function AreaChart({
  title,
  periods,
  format = "number",
  currency: givenCurrency,
  summary = "sum",
  lowerIsBetter = false,
  color = "var(--chart-1)",
  softColor = "var(--chart-1-soft)",
  loading = false,
  emptyTitle = "Nothing to show yet",
  emptyText = "Your numbers will appear here as they come in.",
  className,
  style,
  motion,
  ...props
}: AreaChartProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const { locale, currency: ownCurrency } = useLocale()
  const currency = givenCurrency ?? ownCurrency
  const [picked, setPicked] = React.useState(0)
  const period = periods[picked] ?? periods[0]
  const points = period?.points ?? []
  const empty = !loading && points.length === 0

  const compared =
    points.length > 0 && points.every((point) => point.previous !== undefined)
  const total = points.length
    ? summarize(
        points.map((point) => point.value),
        summary
      )
    : 0
  const change = compared
    ? describeChange({
        locale,
        value: total!,
        previous: summarize(
          points.map((point) => point.previous ?? 0),
          summary
        ),
        comparedTo: period!.comparedTo ?? "the period before",
        format,
        lowerIsBetter,
      })
    : null

  return (
    <Card
      data-snug="area-chart"
      aria-busy={loading}
      style={
        {
          "--trend": color,
          "--trend-soft": softColor,
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        "gap-0 overflow-visible px-(--look-pad,1.25rem) py-5 @2xl/main:px-(--look-pad,1.75rem) @2xl/main:py-7",
        className
      )}
      data-motion={motion}
      {...props}
    >
      <Tabs
        value={String(picked)}
        onValueChange={(value) => setPicked(Number(value))}
        className="gap-0"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-sm text-muted-foreground">{title}</h2>
            <div className="mt-2.5 flex min-h-9 flex-wrap items-center gap-x-3 gap-y-2">
              {loading ? (
                <span className="h-8 w-36 animate-pulse rounded-lg bg-muted motion-reduce:animate-none" />
              ) : (
                <span className="text-4xl leading-none font-medium tracking-[-0.03em]">
                  {empty ? (
                    "–"
                  ) : (
                    <AnimatedText
                      text={formatValue(total!, format, currency, locale)}
                    />
                  )}
                </span>
              )}
              {!loading && change && (
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  <TrendBadge change={change} />
                  {change.detail}
                </span>
              )}
            </div>
          </div>
          {periods.length > 1 && (
            <TabsList variant="segmented" aria-label="Time range">
              {periods.map((item, index) => (
                <TabsTrigger
                  key={item.label}
                  value={String(index)}
                  disabled={loading}
                >
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>
          )}
        </div>

        {/* One panel for every range. It stays in place, so the chart can glide. */}
        <TabsContent value={String(picked)} tabIndex={-1} className="mt-6">
          {loading || empty ? (
            <div
              className="relative flex justify-center pt-12"
              style={{ height: HEIGHT + 32 }}
            >
              <PlaceholderBars loading={loading} />
              {loading ? (
                <span className="sr-only">Loading {title.toLowerCase()}</span>
              ) : (
                <div className="relative max-w-64 text-center">
                  <p className="font-medium">{emptyTitle}</p>
                  <p className="mt-1 text-xs text-balance text-muted-foreground">
                    {emptyText}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <TrendPlot
              title={title}
              points={points}
              format={format}
              currency={currency}
              lowerIsBetter={lowerIsBetter}
            />
          )}
        </TabsContent>
      </Tabs>
    </Card>
  )
}

export {
  AreaChart,
  type AreaChartProps,
  type AreaChartPeriod,
  type AreaChartPoint,
}
