"use client"

import * as React from "react"

import { XIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { Card } from "@/components/snug/card"
import { TrendBadge, describeChange } from "@/components/snug/trend-badge"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/snug/tabs"
import {
  readAt,
  useCursor,
  useGlide,
  useWidth,
} from "@/components/snug/hooks/use-chart"
import { useValue } from "@/components/snug/hooks/use-value"
import {
  drawPath,
  formatTicks,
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
  /** The label of the period on show, when you keep it yourself. */
  period?: string
  /** The label of the period to start with. Otherwise it is the first one. */
  defaultPeriod?: string
  /** Called with the label of the period that was picked, to load it then. */
  onPeriodChange?: (label: string) => void
  format?: ValueFormat
  currency?: string
  /** How the big number is worked out. Use "average" or "last" for rates. */
  summary?: "sum" | "average" | "last"
  /** Turn on for figures like refunds, where going down is good. */
  lowerIsBetter?: boolean
  /** Any CSS color. The line fades from the soft one to the full one. */
  color?: string
  softColor?: string
  /** With numbers already there, they stay on show and step back a little. */
  loading?: boolean
  emptyTitle?: string
  emptyText?: string
}

const HEIGHT = 232
const TOP = 20
const FLOOR = HEIGHT - 6
const RIGHT = 14
const PITCH = 8
const BAR = 3
const HOVER_CARD = 188

type Summary = NonNullable<AreaChartProps["summary"]>

/** What the points say together. One point only speaks for itself. */
function readPoints(points: AreaChartPoint[], summary: Summary) {
  const [first, last] = [points[0], points[points.length - 1]]
  if (!first || !last || points.length === 1) return first
  const together = (values: number[]) => {
    if (summary === "last") return values[values.length - 1]!
    const sum = values.reduce((all, value) => all + value, 0)
    return summary === "sum" ? sum : sum / values.length
  }
  const point: AreaChartPoint = {
    label: `${first.label} – ${last.label}`,
    value: together(points.map((point) => point.value)),
  }
  if (isCompared(points))
    point.previous = together(points.map((point) => point.previous!))
  return point
}

const isCompared = (points: AreaChartPoint[]) =>
  points.every((point) => point.previous !== undefined)

/**
 * How an average is shown. Whole minutes stay whole, and 4.35 stars keep their
 * decimals. The change next to it is still worked out from the exact one.
 */
const tidy = (value: number, points: AreaChartPoint[]) =>
  Math.abs(value) >= 10 && points.every((one) => Number.isInteger(one.value))
    ? Math.round(value)
    : value

/** Quiet bars that hold the chart's place while it loads or has no data. */
function PlaceholderBars({ loading }: { loading: boolean }) {
  const id = React.useId()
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
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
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
              fill={`url(#${id})`}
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
  summary,
  format,
  currency,
  lowerIsBetter,
  zoomed,
  onZoom,
}: {
  title: string
  points: AreaChartPoint[]
  summary: Summary
  format: ValueFormat
  currency: string
  lowerIsBetter: boolean
  zoomed: boolean
  /** Looks closer at the points from the first to the second, or at all. */
  onZoom: (range: [from: number, to: number] | null) => void
}) {
  const { locale } = useLocale()
  const id = React.useId()
  const [ref, width] = useWidth()
  // Where a range was started, by dragging or with Shift and an arrow key.
  const [anchor, setAnchor] = React.useState<number | null>(null)

  const last = points.length - 1
  const alone = last === 0
  const compared = isCompared(points)
  const say = (value: number) =>
    formatValue(tidy(value, points), format, currency, locale)
  const rangeTo = (index: number): [from: number, to: number] => [
    Math.min(anchor ?? index, index),
    Math.max(anchor ?? index, index),
  ]
  const readTo = (index: number) => {
    const [from, to] = rangeTo(index)
    return readPoints(points.slice(from, to + 1), summary)!
  }

  const { active, setActive, keyboard } = useCursor(
    points.length,
    last,
    (index) => {
      const { label, detail, value, previous } = readTo(index)
      const before = compared && `, ${say(previous!)} before`
      return `${detail ?? label}, ${say(value)}${before || ""}`
    }
  )
  const shown = active ?? last
  const [from, to] = rangeTo(shown)
  const reading = readTo(shown)

  const { ticks, target } = React.useMemo(() => {
    const now = points.map((point) => point.value)
    const before = points.map((point) => (compared ? point.previous! : 0))
    const all = compared ? [...now, ...before] : now
    // Bars that stand alone must start at zero. Lines that are compared can
    // zoom in, with the scale shown.
    const ticks = roundTicks(
      compared ? Math.min(...all) : Math.min(0, ...all),
      compared ? Math.max(...all) : Math.max(0, ...all)
    )
    const [low, high] = [ticks[0]!, ticks[ticks.length - 1]!]
    // The same number of steps between all points, so none is left out.
    const samples = last ? Math.ceil(200 / last) * last + 1 : 2
    return {
      ticks,
      // Kept as 0 to 1 so one period can glide into another with its own scale.
      target: [now, before].map((values) =>
        sampleCurve(values, samples).map((value) =>
          Math.min(1, Math.max(0, (value - low) / (high - low)))
        )
      ),
    }
  }, [points, compared, last])
  const shape = useGlide(target, ref)

  const labels = formatTicks(ticks, format, currency, locale)
  // Half pixels put the bars exactly on the pixel grid, so all look equally sharp.
  const left = Math.max(...labels.map((label) => label.length)) * 7 + 22.5
  const span = Math.max(1, width - RIGHT - 1 - Math.floor(left))
  const toX = (index: number) =>
    alone ? left + Math.round(span / 2) : left + (index / last) * span
  const toY = (share: number) => FLOOR - share * (FLOOR - TOP)

  const { bars, nowLine, thenLine } = React.useMemo(() => {
    const curveY = (line: number[], x: number) =>
      toY(readAt(line, (x - left) / span))
    // On a slope, a fixed gap looks pinched. This keeps it even along the curve.
    const evenGap = (line: number[], x: number) =>
      6 * Math.hypot(1, (curveY(line, x + 1) - curveY(line, x - 1)) / 2)
    const [now, then] = [shape[0]!, shape[1]!]
    const draw = (line: number[]) =>
      drawPath(
        line.map((share, i) => [
          left + (i / (line.length - 1)) * span,
          toY(share),
        ])
      )
    return {
      nowLine: draw(now),
      thenLine: draw(then),
      // Counted from the right, so the newest bar always sits under the end point.
      bars: Array.from(
        { length: alone ? 5 : Math.floor(span / PITCH) + 1 },
        (_, index) => {
          const x = alone
            ? left + Math.round(span / 2) + (index - 2) * PITCH
            : left + span - index * PITCH
          const [nowY, thenY] = [curveY(now, x), curveY(then, x)]
          const behind = nowY > thenY
          // Where the two lines run close, the gaps shrink so the bars stay whole.
          const room = Math.abs(thenY - nowY)
          const gaps = [evenGap(now, x), compared ? evenGap(then, x) : 0]
          const fit = Math.min(1, (room * 0.5) / (gaps[0]! + gaps[1]!))
          const [nowGap, thenGap] = gaps.map((gap) => gap * fit)
          return {
            x,
            good: compared ? behind === lowerIsBetter : !behind,
            along: alone ? 1 : (x - left) / span,
            y: behind ? thenY + thenGap! : nowY + nowGap!,
            height: room - nowGap! - thenGap!,
            // Starts under whichever line is lower: what both periods share.
            baseY: Math.max(nowY, thenY) + (behind ? nowGap! : thenGap!),
          }
        }
      ),
    }
  }, [shape, left, span, alone, compared, lowerIsBetter])

  const pointX = toX(shown)
  const shareAt = (line: number, index: number) =>
    readAt(shape[line]!, alone ? 0 : index / last)
  const pointY = toY(shareAt(0, shown))

  // Sits beside the point, on whichever side has room, and outside of a range.
  // On narrow screens neither side does, so it goes above and never hides what
  // you touch.
  const narrow = width < 2 * (HOVER_CARD + 22) + left
  const before = toX(from) - HOVER_CARD - 22
  const after = toX(to) + 22
  const toEnd =
    from < to ? after + HOVER_CARD < width : pointX <= width / 2 || before < 0
  const cardX = Math.round(
    Math.min(
      width - HOVER_CARD,
      Math.max(0, narrow ? pointX - HOVER_CARD / 2 : toEnd ? after : before)
    )
  )
  const cardY = narrow
    ? `calc(${Math.round(pointY - 20)}px - 100%)`
    : `min(${HEIGHT + 16}px - 100%, ${Math.round(pointY - 40)}px)`

  // Half a word more than the longest, because the last one ends at the edge.
  const longest = Math.max(...points.map((point) => point.label.length)) * 7
  const labelEvery = Math.ceil((longest * 1.5 + 8) / (span / Math.max(1, last)))

  function pointAt(event: React.PointerEvent<HTMLDivElement>) {
    const x = event.clientX - event.currentTarget.getBoundingClientRect().left
    const index = Math.round(((x - left) / span) * last)
    return Math.min(last, Math.max(0, index))
  }

  /** Two points are no range, so a click or a slip changes nothing. */
  function zoomIn() {
    if (to - from > 1) {
      onZoom([from, to])
      setActive(null)
    }
    setAnchor(null)
  }

  function letGo() {
    setAnchor(null)
    setActive(null)
  }

  function handleKeys(event: React.KeyboardEvent) {
    if (event.key === "Shift") return
    if (event.key === "Enter") return zoomIn()
    if (event.key === "Escape" && active === null && zoomed) {
      event.stopPropagation()
      return onZoom(null)
    }
    setAnchor(event.shiftKey ? (anchor ?? shown) : null)
    keyboard.onKeyDown(event)
  }

  return (
    <div
      ref={ref}
      aria-label={`${title} over time`}
      aria-describedby={`${id}-help`}
      {...keyboard}
      onKeyDown={handleKeys}
      onBlur={letGo}
      onPointerMove={(event) => setActive(pointAt(event))}
      onPointerDown={(event) => {
        setActive(pointAt(event))
        // A finger reads and scrolls, so only a mouse picks a range.
        if (event.pointerType !== "mouse" || event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        setAnchor(pointAt(event))
      }}
      onPointerUp={() => anchor !== null && zoomIn()}
      onPointerCancel={letGo}
      onPointerLeave={letGo}
      onDoubleClick={() => onZoom(null)}
      className={cn(
        "relative touch-pan-y rounded-lg outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-card",
        last > 2 && "cursor-crosshair"
      )}
      style={{ height: HEIGHT + 32 }}
    >
      <span id={`${id}-help`} className="sr-only">
        The arrow keys read each point. Hold Shift to pick a range, and press
        Enter to look closer. Escape goes back.
      </span>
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
                y={toY(index / (ticks.length - 1))}
                dy="4"
                className="fill-muted-foreground tabular-nums"
              >
                {labels[index]}
              </text>
            ))}

            {from < to && (
              <rect
                x={toX(from)}
                y={TOP}
                width={toX(to) - toX(from)}
                height={HEIGHT - TOP}
                rx="6"
                fill="var(--foreground)"
                fillOpacity="0.04"
              />
            )}

            {bars.map((bar, index) => {
              const aside =
                active !== null &&
                (bar.x > toX(to) + PITCH / 2 ||
                  (from < to && bar.x < toX(from) - PITCH / 2))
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
                      opacity={aside ? 0.4 : 1}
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
                      opacity={aside ? 0.2 : 0.4 + bar.along * 0.6}
                      className="transition-opacity duration-150 motion-reduce:transition-none"
                    />
                  )}
                </React.Fragment>
              )
            })}

            {!alone && compared && (
              <path
                d={thenLine}
                fill="none"
                stroke="var(--muted-foreground)"
                strokeOpacity="0.7"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeDasharray="0.1 5"
              />
            )}
            {!alone && (
              <path
                d={nowLine}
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
                cy={toY(shareAt(1, shown))}
                r="4"
                fill="var(--card)"
                stroke="var(--muted-foreground)"
                strokeWidth="1.75"
              />
            )}
            {from < to && anchor !== null && (
              <circle
                cx={toX(anchor)}
                cy={toY(shareAt(0, anchor))}
                r="4.5"
                fill="var(--trend)"
                stroke="var(--card)"
                strokeWidth="2"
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
              aria-hidden
              style={{
                width: HOVER_CARD,
                transform: `translate(${cardX}px, ${cardY})`,
              }}
              className="pointer-events-none absolute start-0 top-0 z-10 rounded-2xl bg-popover p-4 text-xs text-popover-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04),0_20px_40px_-12px_rgb(0_0_0/0.18)] ring-1 ring-foreground/6 transition-transform duration-200 ease-out motion-reduce:transition-none dark:bg-muted dark:ring-foreground/12"
            >
              <div className="text-muted-foreground">
                {reading.detail ?? reading.label}
              </div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <span className="text-2xl leading-none font-medium tracking-[-0.025em]">
                  {say(reading.value)}
                </span>
                {compared && (
                  <TrendBadge
                    change={describeChange({
                      locale,
                      value: reading.value,
                      previous: reading.previous!,
                      comparedTo: "before",
                      format,
                      lowerIsBetter,
                    })}
                  />
                )}
              </div>
              {compared && (
                <div className="mt-2 text-muted-foreground tabular-nums">
                  vs {say(reading.previous!)} before
                </div>
              )}
              {!!reading.parts?.length && (
                <div className="mt-3.5 grid grid-cols-2 gap-3 border-t border-foreground/6 pt-3">
                  {reading.parts.map((part) => (
                    <div key={part.name} className="grid min-w-0 gap-1">
                      <span className="truncate text-muted-foreground">
                        {part.name}
                      </span>
                      <span className="font-medium tabular-nums">
                        {say(part.value)}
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
  period: givenPeriod,
  defaultPeriod,
  onPeriodChange,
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
  ...props
}: AreaChartProps) {
  const { locale, currency: ownCurrency } = useLocale()
  const currency = givenCurrency ?? ownCurrency
  const [picked, setPicked] = useValue(
    givenPeriod,
    defaultPeriod ?? periods[0]?.label ?? "",
    onPeriodChange
  )
  const period = periods.find((one) => one.label === picked) ?? periods[0]
  const all = period?.points

  // A closer look belongs to one period. Another one starts whole again.
  const [zoom, setZoom] = React.useState<[string, number, number] | null>(null)
  const points = React.useMemo(() => {
    if (!all || zoom?.[0] !== period?.label) return all ?? []
    const near = all.slice(zoom![1], zoom![2] + 1)
    return near.length > 1 ? near : all
  }, [all, zoom, period?.label])
  const zoomed = points.length < (all?.length ?? 0)

  const total = readPoints(points, summary)
  const empty = !total && !loading
  const change =
    total?.previous !== undefined &&
    describeChange({
      locale,
      value: total.value,
      previous: total.previous,
      comparedTo: period?.comparedTo ?? "the period before",
      format,
      lowerIsBetter,
    })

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
      {...props}
    >
      <Tabs
        value={period?.label ?? ""}
        onValueChange={setPicked}
        className="gap-0"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex min-h-5 flex-wrap items-center gap-x-2">
              <h2 className="text-sm text-muted-foreground">{title}</h2>
              {zoomed && (
                <Button
                  variant="secondary"
                  size="xs"
                  className="-my-0.5"
                  aria-label={`${total!.label}. Show everything again`}
                  onClick={() => setZoom(null)}
                >
                  {total!.label}
                  <XIcon />
                </Button>
              )}
            </div>
            <div className="mt-2.5 flex min-h-9 flex-wrap items-center gap-x-3 gap-y-2">
              {empty ? (
                <span className="text-4xl leading-none font-medium">–</span>
              ) : total ? (
                <AnimatedText
                  text={formatValue(
                    tidy(total.value, points),
                    format,
                    currency,
                    locale
                  )}
                  className="text-4xl leading-none font-medium tracking-[-0.03em]"
                />
              ) : (
                <span className="h-8 w-36 animate-pulse rounded-lg bg-muted motion-reduce:animate-none" />
              )}
              {change && (
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  <TrendBadge change={change} />
                  {change.detail}
                </span>
              )}
            </div>
          </div>
          {periods.length > 1 && (
            <TabsList variant="segmented" aria-label="Time range">
              {periods.map(({ label }) => (
                <TabsTrigger key={label} value={label}>
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          )}
        </div>

        {/* One panel for every range. It stays in place, so the chart can glide. */}
        <TabsContent
          value={period?.label ?? ""}
          tabIndex={-1}
          className={cn(
            "mt-6 transition-opacity duration-300 motion-reduce:transition-none",
            loading && total && "opacity-45"
          )}
        >
          {!total ? (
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
              summary={summary}
              format={format}
              currency={currency}
              lowerIsBetter={lowerIsBetter}
              zoomed={zoomed}
              onZoom={(range) => {
                // Counted from the first point of the period, not of this view.
                const start = zoomed ? zoom![1] : 0
                setZoom(
                  range && [period!.label, start + range[0], start + range[1]]
                )
              }}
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
