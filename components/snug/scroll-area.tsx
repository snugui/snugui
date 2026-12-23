"use client"

import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

function ScrollArea({
  className,
  children,
  motion,
  ...props
}: ScrollAreaPrimitive.Root.Props & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <ScrollAreaPrimitive.Root
      data-snug="scroll-area"
      className={cn("relative", className)}
      data-motion={motion}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-snug="scroll-area-viewport"
        className="size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  )
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: ScrollAreaPrimitive.Scrollbar.Props) {
  return (
    <ScrollAreaPrimitive.Scrollbar
      data-snug="scroll-area-scrollbar"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        "flex touch-none p-px transition-colors select-none data-horizontal:mx-2 data-horizontal:mb-0.5 data-horizontal:h-2 data-horizontal:flex-col data-vertical:my-2 data-vertical:me-0.5 data-vertical:w-2",
        className
      )}
      {...props}
    >
      <ScrollAreaPrimitive.Thumb
        data-snug="scroll-area-thumb"
        className="relative flex-1 rounded-full bg-foreground/18 transition-colors hover:bg-foreground/30"
      />
    </ScrollAreaPrimitive.Scrollbar>
  )
}

export { ScrollArea, ScrollBar }
