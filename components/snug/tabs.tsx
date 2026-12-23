"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { cn } from "cn"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"

function Tabs({
  className,
  orientation = "horizontal",
  motion,
  ...props
}: TabsPrimitive.Root.Props & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <TabsPrimitive.Root
      data-snug="tabs"
      data-orientation={orientation}
      className={cn(
        "group/tabs flex min-w-0 gap-2 data-horizontal:flex-col",
        className
      )}
      data-motion={motion}
      {...props}
    />
  )
}

type TabsVariant = "line" | "segmented"

/**
 * The top row of a card. Its fine line runs across the whole card, and the tabs
 * sit on it. Anything else inside, such as buttons, goes to the right.
 */
function TabsBar({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="tabs-bar"
      className={cn(
        "flex min-h-14 items-center justify-between gap-4 ps-3 pe-5 shadow-[inset_0_-1px_0_color-mix(in_oklab,var(--foreground)_8%,transparent)]",
        className
      )}
      {...props}
    />
  )
}

/** Marks the edges where more tabs are hidden, so they can fade out. */
function useHiddenEdges() {
  const ref = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    const list = ref.current
    if (!list) return
    const update = () => {
      const left = Math.abs(list.scrollLeft)
      const rest = list.scrollWidth - list.clientWidth - left
      list.toggleAttribute("data-more-start", left > 1)
      list.toggleAttribute("data-more-end", rest > 1)
    }
    const observer = new ResizeObserver(update)
    observer.observe(list)
    list.addEventListener("scroll", update, { passive: true })
    return () => {
      observer.disconnect()
      list.removeEventListener("scroll", update)
    }
  }, [])
  return ref
}

/**
 * One component, two looks:
 * "line" switches between sections of a page.
 * "segmented" changes one setting in place, such as a time range.
 */
function TabsList({
  className,
  variant = "line",
  activateOnFocus = true,
  children,
  ref,
  look,
  motion,
  ...props
}: TabsPrimitive.List.Props & { variant?: TabsVariant } & {
  look?: Look
  motion?: Motion
}) {
  const listRef = useHiddenEdges()
  React.useImperativeHandle(ref, () => listRef.current!)
  return (
    <TabsPrimitive.List
      ref={listRef}
      data-snug="tabs-list"
      data-look={look}
      data-motion={motion}
      data-variant={variant}
      activateOnFocus={activateOnFocus}
      className={cn(
        "group/tabs-list relative isolate inline-flex max-w-full min-w-0 [scrollbar-width:none] overflow-x-auto text-muted-foreground",
        variant === "line" &&
          "gap-1 self-stretch text-sm not-in-data-[snug=tabs-bar]:w-full not-in-data-[snug=tabs-bar]:shadow-[inset_0_-1px_0_color-mix(in_oklab,var(--foreground)_8%,transparent)]",
        variant === "segmented" &&
          "w-fit rounded-[10px] segments p-0.5 text-xs group-data-vertical/tabs:flex-col",
        "[--fade-end:0px] [--fade-start:0px] data-more-end:mask-[linear-gradient(to_right,transparent,black_var(--fade-start),black_calc(100%-var(--fade-end)),transparent)] data-more-end:[--fade-end:2.5rem] data-more-start:mask-[linear-gradient(to_right,transparent,black_var(--fade-start),black_calc(100%-var(--fade-end)),transparent)] data-more-start:[--fade-start:2.5rem]",
        className
      )}
      {...props}
    >
      <TabsPrimitive.Indicator
        data-snug="tabs-indicator"
        renderBeforeHydration
        className={cn(
          "pointer-events-none absolute top-0 left-0 -z-10 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) translate-y-(--active-tab-top) transition-[translate,width] duration-300 ease-snug motion-reduce:transition-none",
          // As wide as the words, not the clickable area around them.
          variant === "line" &&
            "after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-foreground",
          variant === "segmented" && "segment"
        )}
      />
      {children}
    </TabsPrimitive.List>
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-snug="tabs-trigger"
      className={cn(
        "group/tabs-trigger relative inline-flex shrink-0 items-center justify-center gap-2 font-medium whitespace-nowrap transition-colors duration-200 outline-none select-none hover:text-foreground motion-reduce:transition-none data-disabled:pointer-events-none data-disabled:opacity-50 data-active:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[variant=line]/tabs-list:h-14 group-data-[variant=line]/tabs-list:px-3 before:absolute before:inset-x-0 before:inset-y-3 before:-z-10 before:rounded-lg before:transition-colors before:duration-200 group-data-[variant=line]/tabs-list:hover:before:bg-foreground/4 focus-visible:after:absolute focus-visible:after:inset-x-0 focus-visible:after:inset-y-3 focus-visible:after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset group-data-[variant=line]/tabs-list:active:before:bg-foreground/7",
        "group-data-[variant=segmented]/tabs-list:h-7 group-data-[variant=segmented]/tabs-list:rounded-lg group-data-[variant=segmented]/tabs-list:px-3 group-data-[variant=segmented]/tabs-list:focus-visible:after:inset-0 pointer-coarse:group-data-[variant=segmented]/tabs-list:h-9",
        // Until the page is ready the sliding mark is hidden, so the picked tab
        // shows one by itself.
        "group-data-[variant=line]/tabs-list:[[data-snug=tabs-indicator][hidden]~&]:data-active:bg-[linear-gradient(var(--foreground),var(--foreground))] group-data-[variant=line]/tabs-list:[[data-snug=tabs-indicator][hidden]~&]:data-active:bg-[length:calc(100%-1.5rem)_2px] group-data-[variant=line]/tabs-list:[[data-snug=tabs-indicator][hidden]~&]:data-active:bg-bottom group-data-[variant=line]/tabs-list:[[data-snug=tabs-indicator][hidden]~&]:data-active:bg-no-repeat group-data-[variant=segmented]/tabs-list:[[data-snug=tabs-indicator][hidden]~&]:data-active:segment",
        className
      )}
      {...props}
    />
  )
}

/** A quiet number beside a tab's name, such as how many items are inside. */
function TabsCount({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-snug="tabs-count"
      className={cn(
        "font-normal text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return (
    <TabsPrimitive.Panel
      data-snug="tabs-content"
      className={cn("flex-1 text-sm outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsBar, TabsList, TabsTrigger, TabsCount, TabsContent }
