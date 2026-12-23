"use client"

import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

function Progress({
  className,
  children,
  value,
  motion,
  ...props
}: ProgressPrimitive.Root.Props & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <ProgressPrimitive.Root
      value={value}
      data-snug="progress"
      className={cn("flex flex-wrap gap-3", className)}
      data-motion={motion}
      {...props}
    >
      {children}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  )
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      className={cn(
        "relative flex h-2 w-full items-center overflow-x-hidden rounded-full bg-foreground/8",
        className
      )}
      data-snug="progress-track"
      {...props}
    />
  )
}

function ProgressIndicator({
  className,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      data-snug="progress-indicator"
      className={cn(
        "h-full rounded-full bg-linear-to-r from-(--chart-1-soft) to-chart-1 transition-[width] duration-500 ease-snug motion-reduce:transition-none rtl:bg-linear-to-l",
        className
      )}
      {...props}
    />
  )
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      className={cn("text-sm font-medium", className)}
      data-snug="progress-label"
      {...props}
    />
  )
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      className={cn(
        "ms-auto text-sm text-muted-foreground tabular-nums",
        className
      )}
      data-snug="progress-value"
      {...props}
    />
  )
}

export {
  Progress,
  ProgressTrack,
  ProgressIndicator,
  ProgressLabel,
  ProgressValue,
}
