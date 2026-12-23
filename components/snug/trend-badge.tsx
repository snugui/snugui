import { ArrowDownIcon, ArrowUpIcon } from "lucide-react"

import type { ValueFormat as StatFormat } from "@/components/snug/lib/chart"
import { cn } from "cn"

type StatTone = "positive" | "negative" | "neutral"

const toneText: Record<StatTone, string> = {
  positive: "text-positive",
  negative: "text-negative",
  neutral: "text-muted-foreground",
}

// Charts fade from a light to a full tone. Text uses the darker, readable one.
const toneColors: Record<StatTone, string> = {
  positive:
    "[--tone-from:var(--positive-soft)] [--tone-to:var(--positive-fill)]",
  negative:
    "[--tone-from:var(--negative-soft)] [--tone-to:var(--negative-fill)]",
  neutral:
    "[--tone-from:var(--muted-foreground)] [--tone-to:var(--muted-foreground)]",
}

/** Turns two numbers into the change and whether it is good news. */
function describeChange({
  value,
  previous,
  comparedTo,
  format = "number",
  lowerIsBetter = false,
  neutral = false,
  locale = "en-US",
}: {
  value: number
  previous: number
  comparedTo: string
  format?: StatFormat
  lowerIsBetter?: boolean
  /** More is neither good nor bad, so the change stays grey. */
  neutral?: boolean
  locale?: string
}) {
  const difference = value - previous
  if (difference === 0) {
    return {
      direction: "same" as const,
      tone: "neutral" as StatTone,
      amount: null,
      detail: `Same as ${comparedTo}`,
    }
  }

  const up = difference > 0
  const size = Math.abs(difference)
  const tone: StatTone = neutral
    ? "neutral"
    : up === lowerIsBetter
      ? "negative"
      : "positive"
  const direction = up ? ("up" as const) : ("down" as const)

  // A percentage that moves from 4.1% to 4.5% changed by 0.4 points, not 9.8%.
  if (format === "percent") {
    return {
      direction,
      tone,
      amount: `${size.toLocaleString(locale, { maximumFractionDigits: 1 })} pts`,
      detail: `vs ${comparedTo}`,
    }
  }

  return {
    direction,
    tone,
    // There is no meaningful percentage when the earlier period was zero.
    amount:
      previous === 0
        ? null
        : `${((size / Math.abs(previous)) * 100).toLocaleString(locale, { maximumFractionDigits: 1 })}%`,
    detail: `vs ${comparedTo}`,
  }
}

/** The tinted label with an arrow, e.g. "↑ 12.5%". Empty when nothing changed. */
function TrendBadge({
  change,
  className,
}: {
  change: ReturnType<typeof describeChange>
  className?: string
}) {
  if (change.direction === "same") return null
  const Arrow = change.direction === "up" ? ArrowUpIcon : ArrowDownIcon

  return (
    <span
      data-snug="trend-badge"
      className={cn(
        "inline-flex h-6 shrink-0 items-center gap-0.5 rounded-full bg-(--tone-to)/12 ps-1.5 pe-2 text-xs font-medium whitespace-nowrap tabular-nums",
        toneColors[change.tone],
        toneText[change.tone],
        className
      )}
    >
      <Arrow aria-hidden className="size-3.5" strokeWidth={2.5} />
      <span className="sr-only">
        {change.direction === "up" ? "Up" : "Down"}
      </span>
      {change.amount ?? "New"}
    </span>
  )
}

export { TrendBadge, describeChange, toneColors, type StatFormat }
