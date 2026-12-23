"use client"

import * as React from "react"
import { ChevronRightIcon } from "lucide-react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/snug/collapsible"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type ReasoningProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** What it does right now, e.g. "Reading 12 letters". */
  now: string
  /** Seconds it took. Set it once it is done. */
  duration?: number
  /** Its notes, for people who want to know. */
  children?: React.ReactNode
}

/** Says what the AI is doing while you wait, and how long it took after. */
function Reasoning({
  now,
  duration,
  children,
  className,
  motion,
  ...props
}: ReasoningProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const done = duration !== undefined
  const text = done
    ? `Thought for ${duration < 1 ? "a moment" : `${Math.round(duration)} ${Math.round(duration) === 1 ? "second" : "seconds"}`}`
    : now
  const words = (
    <span role="status" className={cn(!done && "shining")}>
      {text}
    </span>
  )
  return (
    <div
      data-snug="reasoning"
      className={cn("text-sm text-muted-foreground", className)}
      data-motion={motion}
      {...props}
    >
      {children ? (
        <Collapsible>
          <CollapsibleTrigger className="group/think flex items-center gap-1.5 rounded-md outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
            {words}
            <ChevronRightIcon className="size-3.5 transition-transform duration-200 ease-snug group-aria-expanded/think:rotate-[calc(90deg*var(--dir,1))] motion-reduce:transition-none" />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="mt-2 border-s-2 border-foreground/8 ps-4 leading-6">
              {children}
            </div>
          </CollapsibleContent>
        </Collapsible>
      ) : (
        words
      )}
    </div>
  )
}

export { Reasoning, type ReasoningProps }
