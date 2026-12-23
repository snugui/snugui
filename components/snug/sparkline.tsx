import * as React from "react"

import { smoothPath } from "@/components/snug/lib/chart"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type SparklineProps = Omit<React.ComponentProps<"svg">, "values"> & {
  values: number[]
  /** Said to screen readers, e.g. "Up from 12 to 40 in June". */
  label: string
  /** Colors it by where it went. Leave it out for a line that takes no side. */
  tone?: "good" | "bad"
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
}

/** A line as small as a word. For tables, lists and sentences. */
function Sparkline({
  values,
  label,
  tone,
  className,
  motion,
  ...props
}: SparklineProps) {
  const low = Math.min(...values)
  const range = Math.max(...values) - low
  const at = (value: number) => (range ? 20 - ((value - low) / range) * 16 : 12)
  const step = 60 / Math.max(1, values.length - 1)
  return (
    <svg
      data-snug="sparkline"
      role="img"
      aria-label={label}
      viewBox="0 0 68 24"
      className={cn(
        "inline-block h-6 w-17 shrink-0 align-middle text-muted-foreground",
        tone === "good" && "text-(--positive-fill)",
        tone === "bad" && "text-(--negative-fill)",
        className
      )}
      data-motion={motion}
      {...props}
    >
      {values.length > 1 && (
        <path
          d={smoothPath(values, (index) => 2 + index * step, at)}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {values.length > 0 && (
        <circle
          cx={values.length > 1 ? 62 : 34}
          cy={at(values[values.length - 1]!)}
          r="2.75"
          fill="currentColor"
        />
      )}
    </svg>
  )
}

export { Sparkline, type SparklineProps }
