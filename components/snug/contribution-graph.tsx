"use client"

import * as React from "react"
import { addDays, differenceInCalendarDays, parseISO } from "date-fns"

import { Card } from "@/components/snug/card"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { firstWeekday, formatDate } from "@/components/snug/lib/locale"
import { cn } from "cn"
import { useLocale } from "@/components/snug/locale-provider"

type ContributionGraphProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: string
  /** The first day, like "2025-07-01", then one number for each day. */
  start: string
  days: number[]
  /** What one and many are called, e.g. ["order", "orders"]. */
  unit: [one: string, many: string]
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
}

/** A whole year of days in one picture. Point at one to read it. */
function ContributionGraph({
  title,
  start,
  days,
  unit,
  look,
  motion,
  className,
  ...props
}: ContributionGraphProps) {
  const { locale } = useLocale()
  const first = parseISO(start)
  const before = (first.getDay() - firstWeekday(locale) + 7) % 7
  // A year with nothing in it has no best day.
  const best = days.some(Boolean) ? days.indexOf(Math.max(...days)) : undefined
  const [at, setAt] = React.useState<number>()
  const grid = React.useRef<HTMLDivElement>(null)
  const top = Math.max(1, ...days)
  const total = days.reduce((sum, count) => sum + count, 0)
  const say = (count: number) =>
    `${count.toLocaleString(locale)} ${count === 1 ? unit[0] : unit[1]}`
  // Four steps, so a busy day stands out without hiding the quiet ones.
  const step = (count: number) =>
    count === 0 ? 0 : Math.max(1, Math.ceil((count / top) * 4))
  const weeks = Math.ceil((before + days.length) / 7)
  const months = Array.from({ length: weeks }, (_, week) =>
    addDays(first, week * 7 - before + 6)
  ).flatMap((date, week, all) =>
    week > 0 && date.getMonth() !== all[week - 1]!.getMonth()
      ? [{ week, name: formatDate(date, { month: "short" }, locale) }]
      : []
  )
  const read = at ?? best

  return (
    <Card
      data-snug="contribution-graph"
      look={look}
      motion={motion}
      className={cn("gap-0 px-(--look-pad,1.25rem) py-5", className)}
      {...props}
    >
      <div className="text-sm text-muted-foreground">{title}</div>
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="text-2xl leading-none font-medium tracking-[-0.025em]">
          {say(total)}
        </span>
        <span
          aria-live="polite"
          className="text-sm text-muted-foreground tabular-nums"
        >
          {read !== undefined && (
            <>
              {say(days[read] ?? 0)} on{" "}
              {formatDate(
                addDays(first, read),
                { month: "long", day: "numeric", year: "numeric" },
                locale
              )}
              {at === undefined && ", the best day"}
            </>
          )}
        </span>
      </div>
      {/* On a phone it opens at the end, where the latest days are. */}
      <div
        className="relative mt-5 flex [scrollbar-width:none] flex-row-reverse overflow-x-auto"
        role="group"
        aria-label={title}
      >
        <div dir="ltr" className="min-w-180 flex-1">
          <div
            ref={grid}
            tabIndex={0}
            role="img"
            aria-label={`${say(total)} from ${formatDate(first, { month: "long", year: "numeric" }, locale)}. Use the arrow keys to read each day`}
            onPointerLeave={() => setAt(undefined)}
            onBlur={() => setAt(undefined)}
            onPointerMove={(event) => {
              const cell = (event.target as HTMLElement).dataset.day
              setAt(cell === undefined ? undefined : Number(cell))
            }}
            onPointerDown={(event) => {
              const cell = (event.target as HTMLElement).dataset.day
              if (cell !== undefined) setAt(Number(cell))
            }}
            onKeyDown={(event) => {
              const by =
                {
                  ArrowRight: 7,
                  ArrowLeft: -7,
                  ArrowDown: 1,
                  ArrowUp: -1,
                }[event.key] ?? 0
              if (!by) return
              event.preventDefault()
              setAt(Math.min(days.length - 1, Math.max(0, (read ?? 0) + by)))
            }}
            style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
            className="grid grid-flow-col grid-rows-7 gap-[3px] rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-(--look-ground,var(--card))"
          >
            {Array.from({ length: before }, (_, index) => (
              <span key={`before-${index}`} />
            ))}
            {days.map((count, index) => (
              <span
                key={index}
                data-day={index}
                style={{
                  backgroundColor: [
                    "color-mix(in oklab, var(--foreground) 6%, transparent)",
                    "color-mix(in oklab, var(--chart-1) 28%, transparent)",
                    "color-mix(in oklab, var(--chart-1) 50%, transparent)",
                    "color-mix(in oklab, var(--chart-1) 75%, transparent)",
                    "var(--chart-1)",
                  ][step(count)],
                }}
                className={cn(
                  "aspect-square rounded-[3px]",
                  index === at && "ring-2 ring-foreground"
                )}
              />
            ))}
          </div>
          <div
            aria-hidden
            className="relative mt-2 h-4 text-xs text-muted-foreground"
          >
            {months.map((month) => (
              <span
                key={month.week}
                style={{ left: `${(month.week / weeks) * 100}%` }}
                className="absolute"
              >
                {month.name}
              </span>
            ))}
          </div>
        </div>
      </div>
      <span className="sr-only">
        {differenceInCalendarDays(addDays(first, days.length), first)} days
      </span>
    </Card>
  )
}

export { ContributionGraph, type ContributionGraphProps }
