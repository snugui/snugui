"use client"

import * as React from "react"

import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type MarqueeProps = React.ComponentProps<"div"> & {
  /** Seconds for one full round. */
  seconds?: number
  back?: boolean
}

/** Moves slowly to the side, for logos and photos. It stops under the mouse. */
function Marquee({
  seconds = 40,
  back = false,
  className,
  children,
  motion,
  ...props
}: MarqueeProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <div
      data-snug="marquee"
      // Focus stops it. With less motion, the arrow keys scroll it.
      tabIndex={0}
      className={cn(
        "group/row flex overflow-hidden mask-x-from-90% outline-none [--gap:1.5rem] focus-visible:ring-2 focus-visible:ring-ring motion-reduce:overflow-x-auto",
        className
      )}
      data-motion={motion}
      {...props}
    >
      {[false, true].map((copy) => (
        <div
          key={String(copy)}
          aria-hidden={copy || undefined}
          inert={copy}
          style={{
            animationDuration: `${seconds}s`,
            animationDirection: back ? "reverse" : undefined,
          }}
          className={cn(
            "flex min-w-full shrink-0 animate-pass items-center justify-around gap-(--gap) pe-(--gap) group-focus-within/row:[animation-play-state:paused] group-hover/row:[animation-play-state:paused] motion-reduce:animate-none",
            copy && "motion-reduce:hidden"
          )}
        >
          {children}
        </div>
      ))}
    </div>
  )
}

export { Marquee, type MarqueeProps }
