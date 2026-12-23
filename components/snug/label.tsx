"use client"

import * as React from "react"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

function Label({
  className,
  motion,
  ...props
}: React.ComponentProps<"label"> & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <label
      data-snug="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      data-motion={motion}
      {...props}
    />
  )
}

export { Label }
