import * as React from "react"

import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

function Spinner({
  className,
  motion,
  ...props
}: React.ComponentProps<"svg"> & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <svg
      data-snug="spinner"
      role="status"
      aria-label="Loading"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={cn(
        "size-4 animate-spin [animation-duration:0.8s] motion-reduce:[animation-duration:2.4s]",
        className
      )}
      data-motion={motion}
      {...props}
    >
      <circle cx="8" cy="8" r="6" opacity="0.25" />
      <path d="M14 8a6 6 0 0 0-6-6" strokeLinecap="round" />
    </svg>
  )
}

export { Spinner }
