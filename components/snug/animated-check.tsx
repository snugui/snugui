import * as React from "react"

import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type AnimatedCheckProps = Omit<React.ComponentProps<"svg">, "children"> & {
  /** It didn't work. */
  failed?: boolean
}

/** Draws itself once. For the moment when something big worked, or didn't. */
function AnimatedCheck({
  failed = false,
  className,
  motion,
  ...props
}: AnimatedCheckProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const line =
    "animate-[draw_450ms_var(--ease-snug)_both] [stroke-dasharray:1] motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]"
  return (
    <svg
      data-snug="animated-check"
      role="img"
      aria-label={failed ? "It didn't work" : "Done"}
      viewBox="0 0 64 64"
      fill="none"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "size-16",
        failed ? "text-(--negative-fill)" : "text-(--positive-fill)",
        className
      )}
      data-motion={motion}
      {...props}
    >
      <circle cx="32" cy="32" r="32" fill="currentColor" opacity="0.13" />
      <circle
        cx="32"
        cy="32"
        r="22"
        pathLength="1"
        stroke="currentColor"
        transform="rotate(-90 32 32)"
        className={line}
      />
      {(failed
        ? ["M25 25L39 39", "M39 25L25 39"]
        : ["M23 33L29.5 39.5L42 26"]
      ).map((path, index) => (
        <path
          key={path}
          d={path}
          pathLength="1"
          stroke="currentColor"
          style={{ animationDelay: `${300 + index * 120}ms` }}
          className={line}
        />
      ))}
    </svg>
  )
}

export { AnimatedCheck, type AnimatedCheckProps }
