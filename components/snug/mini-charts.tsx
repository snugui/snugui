"use client"

import * as React from "react"

import { Card } from "@/components/snug/card"
import { useCursor, useWidth } from "@/components/snug/hooks/use-chart"
import {
  drawPath,
  formatValue,
  sampleCurve,
  type ValueFormat,
} from "@/components/snug/lib/chart"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"
import { useLocale } from "@/components/snug/locale-provider"

const palette = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
]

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
      <div aria-live="polite" className="mt-2.5">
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

/** Each value is a small group of slim bars. The highest one leads. */
function BarChart({
  title,
  data,
  format,
  currency,
  ...props
}: BaseProps & { data: Item[] }) {
  const { locale } = useLocale()
  const id = React.useId()
  const [ref, width] = useWidth()
  const { active, setActive, keyboard } = useCursor(data.length, 0)

  const values = data.map((item) => Math.max(0, item.value))
  const high = Math.max(...values, 0)
  const best = values.indexOf(high)
  const shown = active ?? best
  const slot = width / data.length
  // All of them in full, or all of them short. A mix looks like a mistake.
  const full = data.every((item) => item.name.length * 7 < slot)
  // Wide cards get more slim bars in each group, not bigger gaps between them.
  const perGroup = Math.max(
    1,
    Math.min(5, Math.floor((slot - 10) / 6)),
    Math.floor((slot * 0.65) / 6)
  )
  const groupWidth = perGroup * 6 - 3

  return (
    <MiniCard
      title={title}
      empty={data.length === 0}
      headline={formatValue(data[shown]?.value ?? 0, format, currency, locale)}
      description={
        active !== null
          ? (data[shown]?.name ?? "")
          : high > 0
            ? `${data[shown]?.name}, the highest`
            : "Nothing yet"
      }
      {...props}
    >
      <div
        ref={ref}
        role="group"
        aria-label={`${title}. Use the left and right arrow keys to read each one.`}
        {...keyboard}
        onPointerLeave={() => setActive(null)}
        className={cn("relative h-40", focusRing)}
      >
        {width > 0 && (
          <svg
            aria-hidden
            width={width}
            height="160"
            className="absolute start-0 top-0 text-xs"
          >
            <defs>
              <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--chart-1)" />
                <stop
                  offset="1"
                  stopColor="var(--chart-1-soft)"
                  stopOpacity="0.25"
                />
              </linearGradient>
            </defs>
            {data.map((item, index) => {
              const start = Math.round(index * slot + (slot - groupWidth) / 2)
              const height = Math.max(3, (values[index]! / (high || 1)) * 130)
              return (
                <g
                  key={item.name}
                  onPointerEnter={() => setActive(index)}
                  onPointerDown={() => setActive(index)}
                >
                  <rect
                    x={index * slot}
                    width={slot}
                    height="160"
                    fill="transparent"
                  />
                  {Array.from({ length: perGroup }, (_, bar) => (
                    <rect
                      key={bar}
                      data-part="bar"
                      style={{
                        animationDelay: `calc(${index * 40}ms * var(--lively, 0))`,
                      }}
                      x={start + bar * 6}
                      y={130 - height}
                      width="3"
                      height={height}
                      rx="1.5"
                      fill={`url(#${id})`}
                      opacity={index === shown ? 1 : 0.3}
                      className="transition-opacity duration-150 motion-reduce:transition-none"
                    />
                  ))}
                  <text
                    x={(index + 0.5) * slot}
                    y="156"
                    textAnchor="middle"
                    className={cn(
                      "fill-muted-foreground",
                      index === shown && "fill-foreground font-medium"
                    )}
                  >
                    {full ? item.name : item.name.slice(0, slot < 34 ? 1 : 3)}
                  </text>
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
  const { active, setActive, keyboard } = useCursor(data.length, 0)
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
    const percent = (values[index]! / total) * 100
    if (percent > 0 && percent < 1) return "<1%"
    if (percent > 99 && percent < 100) return ">99%"
    return `${Math.round(percent)}%`
  }

  return (
    <MiniCard
      title={title}
      empty={empty}
      headline={formatValue(
        values[active ?? largest] ?? 0,
        format,
        currency,
        locale
      )}
      description={`${data[active ?? largest]?.name}, ${share(active ?? largest)} of the total`}
      {...props}
    >
      <div
        role="group"
        aria-label={`${title}. Use the left and right arrow keys to read each part.`}
        {...keyboard}
        onPointerLeave={() => setActive(null)}
        className={cn("flex h-40 items-center gap-6", focusRing)}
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
                stroke={palette[owner % palette.length]}
                strokeWidth="3"
                strokeLinecap="round"
                opacity={active === null || active === owner ? 1 : 0.2}
                className="transition-opacity duration-150 motion-reduce:transition-none"
              />
            </g>
          ))}
        </svg>
        <ul className="grid min-w-0 flex-1 gap-2.5 text-xs">
          {data.map((item, index) => (
            <li
              key={item.name}
              onPointerEnter={() => setActive(index)}
              className={cn(
                "flex items-center gap-2 text-muted-foreground transition-opacity duration-150 motion-reduce:transition-none",
                active !== null && active !== index && "opacity-45"
              )}
            >
              <span
                style={{ background: palette[index % palette.length] }}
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
  series: { name: string; values: number[] }[]
}) {
  const { locale } = useLocale()
  const [ref, width] = useWidth()
  const { active, setActive, keyboard } = useCursor(labels.length)
  const empty = labels.length === 0 || series.length === 0
  const last = labels.length - 1
  const shown = active ?? last

  const every = series.flatMap((line) => line.values)
  // There is no scale on show, so it starts at zero to keep heights honest.
  const low = Math.min(0, ...every)
  const high = Math.max(0, ...every) || 1
  const span = Math.max(1, width - 14)
  const toX = (share: number) => 5 + share * span
  const toY = (value: number) =>
    10 + (1 - Math.min(1, Math.max(0, (value - low) / (high - low)))) * 96
  const shownX = toX(last > 0 ? shown / last : 0.5)

  function handlePointer(event: React.PointerEvent<HTMLDivElement>) {
    const x = event.clientX - event.currentTarget.getBoundingClientRect().left
    const index = Math.round(((x - 5) / span) * last)
    setActive(Math.min(last, Math.max(0, index)))
  }

  return (
    <MiniCard
      title={title}
      empty={empty}
      headline={formatValue(
        series[0]?.values[shown] ?? 0,
        format,
        currency,
        locale
      )}
      description={`${series[0]?.name}, ${labels[shown]}`}
      {...props}
    >
      <div className="grid h-40 content-between">
        <div
          ref={ref}
          role="group"
          aria-label={`${title}. Use the left and right arrow keys to read each point.`}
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
                const line = series[index]
                const color = palette[index % palette.length]
                const lead = index === 0
                return (
                  <g key={line!.name}>
                    {last > 0 && (
                      <path
                        data-part="line"
                        d={drawPath(
                          sampleCurve(line!.values, 121).map((value, i) => [
                            toX(i / 120),
                            toY(value),
                          ])
                        )}
                        fill="none"
                        stroke={color}
                        strokeWidth={lead ? 2.5 : 2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                    <circle
                      cx={shownX}
                      cy={toY(line!.values[shown] ?? 0)}
                      r={lead ? 5.5 : 4.5}
                      fill={color}
                      stroke="var(--card)"
                      strokeWidth="2"
                    />
                  </g>
                )
              })}
            </svg>
          )}
        </div>
        <ul className="flex flex-wrap gap-x-3.5 gap-y-1.5 text-xs">
          {series.map((line, index) => (
            <li
              key={line.name}
              className="flex items-center gap-1.5 text-muted-foreground"
            >
              <span
                style={{ background: palette[index % palette.length] }}
                className="h-3 w-[3px] rounded-full"
              />
              {line.name}
              <span className="font-medium text-foreground tabular-nums">
                {formatValue(line.values[shown] ?? 0, format, currency, locale)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </MiniCard>
  )
}

export { BarChart, DonutChart, LineChart }
