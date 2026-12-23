"use client"

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

function Separator({
  className,
  orientation = "horizontal",
  motion,
  ...props
}: SeparatorPrimitive.Props & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <SeparatorPrimitive
      data-snug="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-foreground/8 data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
        className
      )}
      data-motion={motion}
      {...props}
    />
  )
}

export { Separator }
