import * as React from "react"

import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type ProgressRingProps = Omit<React.ComponentProps<"span">, "children"> & {
  value: number
  max?: number
  /** Read out by screen readers, e.g. "Setup". */
  label: string
  /** Goes in the middle. */
  children?: React.ReactNode
}

/** How far along, in very little space. It closes when everything is done. */
function ProgressRing({
  value,
  max = 100,
  label,
  className,
  children,
  motion,
  ...props
}: ProgressRingProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const part = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0
  return (
    <span
      data-snug="progress-ring"
      data-done={part === 1 || undefined}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn(
        "relative grid size-9 shrink-0 place-items-center text-[11px] font-semibold tabular-nums",
        className
      )}
      data-motion={motion}
      {...props}
    >
      <svg
        aria-hidden
        viewBox="0 0 36 36"
        fill="none"
        strokeWidth="4"
        className="absolute inset-0 size-full -rotate-90"
      >
        <circle cx="18" cy="18" r="15.5" className="stroke-foreground/9" />
        <circle
          cx="18"
          cy="18"
          r="15.5"
          pathLength="100"
          strokeLinecap="round"
          strokeDasharray={`${part * 100} 200`}
          className={cn(
            "stroke-(--positive-fill) transition-[stroke-dasharray] duration-500 ease-snug motion-reduce:transition-none",
            part === 0 && "opacity-0"
          )}
        />
      </svg>
      {children && <span className="relative">{children}</span>}
    </span>
  )
}

export { ProgressRing, type ProgressRingProps }
