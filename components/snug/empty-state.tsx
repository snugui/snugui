import * as React from "react"

import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"

type EmptyStateProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: string
  description?: string
  /** One button that puts the first thing in. */
  action?: React.ReactNode
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
}

// Uneven, the way real names and lines are.
const rows = [
  ["w-28", "w-44"],
  ["w-36", "w-32"],
  ["w-24", "w-40"],
]

/** Nothing here yet. Faint rows show what will be here once there is. */
function EmptyState({
  title,
  description,
  action,
  look,
  motion,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      data-snug="empty-state"
      data-look={look}
      data-motion={motion}
      className={cn("relative overflow-hidden surface", className)}
      {...props}
    >
      <div
        aria-hidden
        className="grid gap-1 mask-b-from-10% mask-b-to-95% px-(--look-pad,1.25rem) pt-5"
      >
        {rows.map(([name, line]) => (
          <div key={name} className="flex items-center gap-3.5 py-2">
            <div className="size-9 rounded-full bg-foreground/7" />
            <div className="grid flex-1 gap-2">
              <div className={cn("h-2.5 rounded-full bg-foreground/9", name)} />
              <div className={cn("h-2.5 rounded-full bg-foreground/5", line)} />
            </div>
            <div className="h-2.5 w-12 rounded-full bg-foreground/6" />
          </div>
        ))}
      </div>
      <div className="relative -mt-6 px-6 pb-9 text-center text-balance">
        <p className="text-lg font-medium tracking-[-0.015em]">{title}</p>
        {description && (
          <p className="mx-auto mt-1 max-w-xs text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        )}
        {action && <div className="mt-5">{action}</div>}
      </div>
    </div>
  )
}

export { EmptyState, type EmptyStateProps }
