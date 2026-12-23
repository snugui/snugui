"use client"

import * as React from "react"

import { InitialsAvatar } from "@/components/snug/initials-avatar"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type ActivityEvent = {
  id: string
  /** Shows a face. Leave it out for things that happen on their own. */
  actor?: string
  /** Shown when there is no person. */
  icon?: React.ReactNode
  /** What happened, after the name. */
  message: React.ReactNode
  /** The time in words, e.g. "9:41". */
  time: string
  /** What they wrote, or what changed. */
  description?: React.ReactNode
}

type ActivityDay = { day: string; events: ActivityEvent[] }

type ActivityFeedProps = React.ComponentProps<"div"> & {
  days: ActivityDay[]
  /** How many to show for each day before folding the rest. */
  max?: number
}

function Day({ day, events, max }: ActivityDay & { max: number }) {
  const [open, setOpen] = React.useState(false)
  const id = React.useId()
  // Folding a single one away would save nothing.
  const folds = events.length > max + 1
  const shown = folds && !open ? events.slice(0, max) : events
  return (
    <section aria-labelledby={id}>
      <h3 id={id} className="mb-3 text-sm font-medium">
        {day}
      </h3>
      <ol>
        {shown.map((event, index) => {
          const last = index === shown.length - 1 && !(folds && !open)
          return (
            <li key={event.id} className="relative flex gap-3.5 pb-5 last:pb-0">
              {!last && (
                <span
                  aria-hidden
                  className="absolute start-4 top-10 bottom-1 w-px -translate-x-1/2 bg-foreground/10 rtl:translate-x-1/2"
                />
              )}
              {event.actor ? (
                <InitialsAvatar
                  name={event.actor}
                  className="size-8 text-[10px]"
                />
              ) : (
                <span
                  aria-hidden
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-foreground/5 text-muted-foreground [&_svg]:size-4"
                >
                  {event.icon}
                </span>
              )}
              <div className="min-w-0 flex-1 pt-1.5">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="text-sm leading-5 text-pretty text-muted-foreground">
                    {event.actor && (
                      <span className="font-medium text-foreground">
                        {event.actor}{" "}
                      </span>
                    )}
                    {event.message}
                  </p>
                  <span className="shrink-0 text-[13px] text-muted-foreground tabular-nums">
                    {event.time}
                  </span>
                </div>
                {event.description && (
                  <div className="mt-2 w-fit max-w-full rounded-2xl rounded-ss-md bg-foreground/4 px-3.5 py-2.5 text-sm leading-6 text-pretty">
                    {event.description}
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>
      {folds && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="relative -my-1 ms-11.5 rounded-lg py-1 text-sm font-medium text-muted-foreground transition-colors duration-150 outline-none after:absolute after:-inset-2 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          {open ? "Show fewer" : `${events.length - max} more`}
        </button>
      )}
    </section>
  )
}

/** What happened, day by day, told in sentences. */
function ActivityFeed({
  days,
  max = 4,
  className,
  motion,
  ...props
}: ActivityFeedProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <div
      data-snug="activity-feed"
      className={cn("grid grid-cols-1 gap-8", className)}
      data-motion={motion}
      {...props}
    >
      {days.map((day) => (
        <Day key={day.day} {...day} max={max} />
      ))}
    </div>
  )
}

export {
  ActivityFeed,
  type ActivityDay,
  type ActivityEvent,
  type ActivityFeedProps,
}
