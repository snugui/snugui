"use client"

import * as React from "react"

import { Card } from "@/components/snug/card"
import { useCursor, useWidth } from "@/components/snug/hooks/use-chart"
import {
  formatValue,
  smoothPath,
  type ValueFormat,
} from "@/components/snug/lib/chart"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"
import { useLocale } from "@/components/snug/locale-provider"

/** Five colors, and the same five softer after that, so none looks the same. */
const colorOf = (index: number) => {
  const color = `var(--chart-${(index % 5) + 1})`
  return index < 5 ? color : `color-mix(in oklab, ${color} 45%, var(--card))`
}

type Item = { name: string; value: number }
type BaseProps = Omit<React.ComponentProps<"div">, "title"> & {
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  title: string
  format?: ValueFormat
  currency?: string
  emptyText?: string
}

/** Writes numbers with the currency and the language around the chart. */
function useSay(format?: ValueFormat, currency?: string) {
  const { locale, currency: ownCurrency } = useLocale()
  return (value: number) =>
    formatValue(value, format, currency ?? ownCurrency, locale)
}

/**
 * The shared card. Reading a mark changes the headline in place, so these
 * small charts never need a floating card on top of them.
 */
function MiniCard({
  title,
  headline,
  description,
  empty,
  emptyText = "Nothing to show yet",
  className,
  children,
  ...props
}: Omit<BaseProps, "format" | "currency"> & {
  headline: string
  description: string
  empty: boolean
}) {
  return (
    <Card
      className={cn("gap-0 px-(--look-pad,1.25rem) py-5", className)}
      {...props}
    >
      <h2 className="text-sm text-muted-foreground">{title}</h2>
      <div className="mt-2.5">
        <div className="text-2xl leading-none font-medium tracking-[-0.025em]">
          {empty ? "–" : headline}
        </div>
        <div className="mt-2 text-xs text-muted-foreground">
          {empty ? emptyText : description}
        </div>
      </div>
      <div className="mt-auto pt-6">
        {empty ? <div className="h-40 rounded-xl bg-muted/50" /> : children}
      </div>
    </Card>
  )
}

const focusRing =
  "rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card"

// The drawings are lifted out of the layout, so their old width can never stop
// the card from shrinking.

/**
 * What fits below the bars: every name, "Mon" for Monday, or only every third
 * name when there are many. A few long ones end in dots.
 */
function fitNames(names: string[], slot: number) {
  const fits = (length: number) => length * 7 + 4 < slot
  const longest = Math.max(...names.map((name) => name.length))
  if (fits(longest)) return names
  const short = names.map((name) => name.slice(0, 3))
  const words = names.every((name) => /^\p{L}+$/u.test(name))
  if (words && names.length <= 12 && new Set(short).size === names.length)
    return fits(3) ? short : names.map((name) => name.charAt(0))
  if (names.length <= 8 && fits(5))
    return names.map((name) =>
      fits(name.length)
        ? name
        : `${name.slice(0, Math.floor((slot - 4) / 7) - 1).trimEnd()}…`
    )
  const every = Math.ceil((longest * 7 + 16) / slot)
  const middle = Math.floor(((names.length - 1) % every) / 2)
  return names.map((name, index) => (index % every === middle ? name : ""))
}

/** Each value is a small group of slim bars. The highest one leads. */
function BarChart({
  title,
  data,
  format,
  currency,
  ...props
}: BaseProps & { data: Item[] }) {
  const id = React.useId()
  const say = useSay(format, currency)
  const [ref, width] = useWidth()
  const { active, setActive, keyboard } = useCursor(
    data.length,
    0,
    (index) => `${data[index]?.name}, ${say(data[index]?.value ?? 0)}`
  )

  const values = data.map((item) => item.value)
  const high = Math.max(...values, 0)
  const low = Math.min(...values, 0)
  const best = values.indexOf(Math.max(...values))
  const shown = active ?? best
  const slot = width / data.length
  const names = fitNames(
    data.map((item) => item.name),
    slot
  )
  // Wide cards get more slim bars in each group, not bigger gaps between them.
  const perGroup = Math.max(
    1,
    Math.min(5, Math.floor((slot - 10) / 6)),
    Math.floor((slot * 0.65) / 6)
  )
  // With hundreds of values even one slim bar is too wide.
  const bar = Math.min(3, Math.max(1, slot * 0.6))
  const groupWidth = perGroup * 6 - 6 + bar
  // Everything is measured from zero, so losses hang below the zero line.
  const scale = 130 / (high - low || 1)
  const zero = high * scale || (low ? 0 : 130)

  function handlePointer(event: React.PointerEvent<HTMLDivElement>) {
    const x = event.clientX - event.currentTarget.getBoundingClientRect().left
    setActive(Math.min(data.length - 1, Math.max(0, Math.floor(x / slot))))
  }

  return (
    <MiniCard
      data-snug="bar-chart"
      title={title}
      empty={data.length === 0}
      headline={say(values[shown] ?? 0)}
      description={
        active !== null
          ? (data[shown]?.name ?? "")
          : high > low
            ? `${data[shown]?.name}, the highest`
            : "Nothing yet"
      }
      {...props}
    >
      <div
        ref={ref}
        aria-label={title}
        {...keyboard}
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
        onPointerLeave={() => setActive(null)}
        className={cn("relative h-40 touch-pan-y", focusRing)}
      >
        {width > 0 && (
          <svg
            aria-hidden
            width={width}
            height="160"
            className="absolute start-0 top-0 overflow-visible text-xs"
          >
            <defs>
              <linearGradient id={`${id}-up`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--chart-1)" />
                <stop
                  offset="1"
                  stopColor="var(--chart-1-soft)"
                  stopOpacity="0.25"
                />
              </linearGradient>
              <linearGradient id={`${id}-down`} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0"
                  stopColor="var(--negative-soft)"
                  stopOpacity="0.4"
                />
                <stop offset="1" stopColor="var(--negative-fill)" />
              </linearGradient>
            </defs>
            {values.map((value, index) => {
              const start = index * slot + (slot - groupWidth) / 2
              const height = Math.max(3, Math.abs(value) * scale)
              const down = value < 0
              return (
                <g key={index}>
                  {Array.from({ length: perGroup }, (_, at) => (
                    <rect
                      key={at}
                      data-part="bar"
                      style={{
                        transformOrigin: down ? "top" : "bottom",
                        // The last one starts after half a second at most.
                        animationDelay: `calc(${Math.min(40, 500 / values.length) * index}ms * var(--lively, 0))`,
                      }}
                      x={(slot < 6 ? start : Math.round(start)) + at * 6}
                      y={down ? zero : zero - height}
                      width={bar}
                      height={height}
                      rx={bar / 2}
                      fill={`url(#${id}-${down ? "down" : "up"})`}
                      opacity={index === shown ? 1 : 0.3}
                      className="transition-opacity duration-150 motion-reduce:transition-none"
                    />
                  ))}
                  {names[index] && (
                    <text
                      x={(index + 0.5) * slot}
                      y="156"
                      textAnchor="middle"
                      className={cn(
                        "fill-muted-foreground",
                        index === shown && "fill-foreground font-medium"
                      )}
                    >
                      {names[index]}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
        )}
      </div>
    </MiniCard>
  )
}

const TURN = 64

/** Shares out the ring's marks so they always add up to a full circle. */
function shareMarks(values: number[]) {
  const total = values.reduce((all, value) => all + value, 0)
  const exact = values.map((value) => (value / total) * TURN)
  const marks = exact.map((mark, i) =>
    values[i]! > 0 ? Math.max(1, Math.floor(mark)) : 0
  )
  while (marks.reduce((all, mark) => all + mark, 0) < TURN) {
    const gaps = exact.map((mark, i) =>
      values[i]! > 0 ? mark - marks[i]! : -1e9
    )
    marks[gaps.indexOf(Math.max(...gaps))]!++
  }
  while (marks.reduce((all, mark) => all + mark, 0) > TURN) {
    marks[marks.indexOf(Math.max(...marks))]!--
  }
  return marks
}

/** A ring of slim marks. Best with two to five parts. */
function DonutChart({
  title,
  data,
  format,
  currency,
  ...props
}: BaseProps & { data: Item[] }) {
  const { locale } = useLocale()
  const say = useSay(format, currency)
  const values = data.map((item) => Math.max(0, item.value))
  const total = values.reduce((all, value) => all + value, 0)
  const empty = total === 0
  const marks = empty ? [] : shareMarks(values)
  const owners = marks.flatMap((count, index) =>
    Array.from({ length: count }, () => index)
  )
  const largest = values.indexOf(Math.max(...values))
  // A tiny part is never "0%", and it never leaves the rest at "100%".
  const share = (index: number) => {
    const part = values[index]! / total
    const write = (part: number) =>
      part.toLocaleString(locale, { style: "percent" })
    if (part > 0 && part < 0.01) return `<${write(0.01)}`
    if (part > 0.99 && part < 1) return `>${write(0.99)}`
    return write(part)
  }
  const { active, setActive, keyboard } = useCursor(
    data.length,
    0,
    (index) => `${data[index]?.name}, ${say(values[index]!)}, ${share(index)}`
  )
  const shown = active ?? largest

  return (
    <MiniCard
      data-snug="donut-chart"
      title={title}
      empty={empty}
      headline={say(values[shown] ?? 0)}
      description={`${data[shown]?.name}, ${share(shown)} of the total`}
      {...props}
    >
      <div
        aria-label={title}
        {...keyboard}
        onPointerLeave={() => setActive(null)}
        className={cn("flex min-h-40 items-center gap-6", focusRing)}
      >
        <svg aria-hidden viewBox="-80 -80 160 160" className="size-36 shrink-0">
          {owners.map((owner, mark) => (
            <g
              key={mark}
              transform={`rotate(${(mark / TURN) * 360})`}
              onPointerEnter={() => setActive(owner)}
              onPointerDown={() => setActive(owner)}
            >
              <rect x="-4" y="-80" width="8" height="34" fill="transparent" />
              <path
                d="M0 -76V-54"
                stroke={colorOf(owner)}
                strokeWidth="3"
                strokeLinecap="round"
                opacity={active === null || active === owner ? 1 : 0.2}
                className="transition-opacity duration-150 motion-reduce:transition-none"
              />
            </g>
          ))}
        </svg>
        <ul className="flex min-w-0 flex-1 flex-col gap-2.5 text-xs">
          {data.map((item, index) => (
            <li
              key={index}
              onPointerEnter={() => setActive(index)}
              className={cn(
                "flex items-center gap-2 text-muted-foreground transition-opacity duration-150 motion-reduce:transition-none",
                active !== null && active !== index && "opacity-45"
              )}
            >
              <span
                style={{ background: colorOf(index) }}
                className="h-3 w-[3px] shrink-0 rounded-full"
              />
              <span className="truncate">{item.name}</span>
              <span className="ms-auto font-medium text-foreground tabular-nums">
                {share(index)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </MiniCard>
  )
}

/** Every run of numbers in a line, and where it starts. A gap ends a run. */
function findRuns(values: (number | null)[]) {
  const runs: { start: number; values: number[] }[] = []
  values.forEach((value, index) => {
    if (value === null) return
    if (index === 0 || values[index - 1] === null)
      runs.push({ start: index, values: [] })
    runs[runs.length - 1]!.values.push(value)
  })
  return runs
}

/** Two to four smooth lines on one scale. The first one leads. */
function LineChart({
  title,
  labels,
  series,
  format,
  currency,
  ...props
}: BaseProps & {
  labels: string[]
  /**
   * One value for each label. A line may stop early, like this year next to
   * last year, and `null` leaves a gap.
   */
  series: { name: string; values: (number | null)[] }[]
}) {
  const say = useSay(format, currency)
  const [ref, width] = useWidth()
  const read = (line: (typeof series)[number] | undefined, index: number) => {
    const value = line?.values[index] ?? null
    return value === null ? "–" : say(value)
  }
  const empty = labels.length === 0 || series.length === 0
  const last = labels.length - 1
  const lead = series[0]?.values.slice(0, last + 1) ?? []
  // Starts at the newest number of the line that leads.
  const newest = lead.findLastIndex((value) => value !== null)
  const start = newest < 0 ? last : newest
  const { active, setActive, keyboard } = useCursor(
    labels.length,
    start,
    (index) =>
      [
        labels[index],
        ...series.map((line) => `${line.name} ${read(line, index)}`),
      ].join(", ")
  )
  const shown = active ?? start

  const span = Math.max(1, width - 14)
  const toX = (index: number) => 5 + (last > 0 ? index / last : 0.5) * span
  const lines = React.useMemo(() => {
    const every = series.flatMap((line) => line.values.map((one) => one ?? 0))
    // There is no scale on show, so it starts at zero to keep heights honest.
    const low = Math.min(0, ...every)
    const high = Math.max(0, ...every) || 1
    const toY = (value: number) => 106 - ((value - low) / (high - low)) * 96
    return series.map(({ values }) => ({
      toY,
      path: findRuns(values.slice(0, last + 1))
        .map((run) =>
          smoothPath(
            run.values,
            (index) => 5 + ((run.start + index) / Math.max(1, last)) * span,
            toY
          )
        )
        .join(""),
    }))
  }, [series, last, span])
  const shownX = toX(shown)

  function handlePointer(event: React.PointerEvent<HTMLDivElement>) {
    const x = event.clientX - event.currentTarget.getBoundingClientRect().left
    const index = Math.round(((x - 5) / span) * last)
    setActive(Math.min(last, Math.max(0, index)))
  }

  return (
    <MiniCard
      data-snug="line-chart"
      title={title}
      empty={empty}
      headline={read(series[0], shown)}
      description={`${series[0]?.name}, ${labels[shown]}`}
      {...props}
    >
      <div className="grid min-h-40 content-between gap-3">
        <div
          ref={ref}
          aria-label={title}
          {...keyboard}
          onPointerMove={handlePointer}
          onPointerDown={handlePointer}
          onPointerLeave={() => setActive(null)}
          className={cn("relative h-29 touch-pan-y", focusRing)}
        >
          {width > 0 && (
            <svg
              aria-hidden
              width={width}
              height="116"
              className="absolute start-0 top-0 overflow-visible"
            >
              {active !== null && (
                <path
                  d={`M${shownX} 4V112`}
                  stroke="var(--foreground)"
                  strokeOpacity="0.12"
                  strokeWidth="1.5"
                />
              )}
              {[...series.keys()].reverse().map((index) => {
                const value = series[index]!.values[shown] ?? null
                const { path, toY } = lines[index]!
                const color = colorOf(index)
                const lead = index === 0
                return (
                  <g key={index}>
                    {last > 0 && (
                      <path
                        data-part="line"
                        d={path}
                        fill="none"
                        stroke={color}
                        strokeWidth={lead ? 2.5 : 2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                    {value !== null && (
                      <circle
                        cx={shownX}
                        cy={toY(value)}
                        r={lead ? 5.5 : 4.5}
                        fill={color}
                        stroke="var(--card)"
                        strokeWidth="2"
                      />
                    )}
                  </g>
                )
              })}
            </svg>
          )}
        </div>
        <ul className="flex flex-wrap gap-x-3.5 gap-y-1.5 text-xs">
          {series.map((line, index) => (
            <li
              key={index}
              className="flex items-center gap-1.5 text-muted-foreground"
            >
              <span
                style={{ background: colorOf(index) }}
                className="h-3 w-[3px] rounded-full"
              />
              {line.name}
              <span className="font-medium text-foreground tabular-nums">
                {read(line, shown)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </MiniCard>
  )
}

export { BarChart, DonutChart, LineChart }
