"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { InitialsAvatar } from "@/components/snug/initials-avatar"
import { Tabs, TabsList, TabsTrigger } from "@/components/snug/tabs"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"

type NotificationAction = {
  label: string
  /** Takes the place of the buttons, e.g. "You let Nina in". */
  result: string
}

type NotificationItem = {
  id: string
  actor: string
  message: React.ReactNode
  time: string
  unread?: boolean
  /** Someone wrote your name. Has its own tab when there are tabs. */
  mention?: boolean
  /** Answer right here. The first one is the main one. */
  answers?: NotificationAction[]
}

type NotificationListProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
  title?: string
  items: NotificationItem[]
  onAnswer?: (item: NotificationItem, answer: NotificationAction | null) => void
  onOpen?: (item: NotificationItem) => void
  onReadAll?: () => void
  empty?: string
  /** Adds All, Unread and Mentions. Worth it from about ten a day. */
  tabs?: boolean
  /**
   * Starts as a pile with the first one on top, so give the newest first. One
   * press opens it. The tabs come out with the rest.
   */
  stacked?: boolean
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
}

/** How much of each card under the top one looks out, in pixels. */
const EDGE = 8
/** Folds away what is under the pile. */
const folds =
  "grid grid-rows-[1fr] transition-[grid-template-rows,opacity,visibility] duration-300 ease-snug motion-reduce:transition-none"
const folded = "invisible grid-rows-[0fr] opacity-0"

/** News for you. Things that need an answer can be answered in place. */
function NotificationList({
  title = "Inbox",
  items,
  onAnswer,
  onOpen,
  onReadAll,
  empty = "Nothing new. Enjoy the quiet.",
  tabs = false,
  stacked = false,
  look,
  motion,
  className,
  ...props
}: NotificationListProps) {
  const id = React.useId()
  const [read, setRead] = React.useState<string[]>([])
  const [given, setGiven] = React.useState<Record<string, NotificationAction>>(
    {}
  )
  const isNew = (item: NotificationItem) =>
    !!item.unread && !read.includes(item.id)
  const fresh = items.filter(isNew).length
  const [tab, setTab] = React.useState<"all" | "unread" | "mentions">("all")
  const shown = items.filter((item) =>
    tab === "mentions"
      ? item.mention
      : // What you just answered stays, so you can still undo it.
        tab === "all" || isNew(item) || given[item.id]
  )
  const [open, setOpen] = React.useState(false)
  // One alone is no pile.
  const canPile = stacked && items.length > 1
  const piled = canPile && !open
  const markRead = (...ids: string[]) =>
    setRead((all) => [...new Set([...all, ...ids])])

  const answer = (item: NotificationItem, one: NotificationAction | null) => {
    setGiven((all) => {
      const next = { ...all }
      if (one) next[item.id] = one
      else delete next[item.id]
      return next
    })
    if (one) markRead(item.id)
    onAnswer?.(item, one)
  }

  const inside = (
    <>
      <div className="flex h-15 items-center justify-between gap-4 px-(--look-pad,1.25rem) pt-1">
        <h3 id={id} className="font-medium tracking-[-0.01em]">
          {title}
          <span
            aria-live="polite"
            className="ms-2 font-normal text-muted-foreground"
          >
            {fresh > 0 && `${fresh} new`}
          </span>
        </h3>
        <div className="-me-2 flex items-center gap-0.5">
          {fresh > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className={cn(canPile && "z-20")}
              onClick={() => {
                markRead(...items.map((item) => item.id))
                onReadAll?.()
              }}
            >
              Mark all read
            </Button>
          )}
          {canPile && (
            <Button
              variant="ghost"
              size="icon-sm"
              data-pile
              aria-expanded={open}
              aria-label={open ? "Show less" : `Show all ${items.length}`}
              onClick={() => {
                setOpen(!open)
                setTab("all")
              }}
              className={cn(
                "text-muted-foreground aria-expanded:bg-transparent",
                // A press anywhere on the pile is a press on this button. It
                // can't shrink then, or it would let go of the pile.
                piled &&
                  "static [scale:none]! after:absolute after:inset-0 after:-bottom-(--edges) after:z-10 pointer-coarse:after:inset-0 pointer-coarse:after:-bottom-(--edges)"
              )}
            >
              <ChevronDownIcon
                className={cn(
                  "transition-[rotate] duration-300 ease-snug motion-reduce:transition-none",
                  open && "rotate-180"
                )}
              />
            </Button>
          )}
        </div>
      </div>
      {tabs && (
        <div inert={piled} className={cn(folds, piled && folded)}>
          <Tabs
            value={tab}
            onValueChange={(next) => setTab(next as typeof tab)}
            className="min-h-0 overflow-hidden px-(--look-pad,1.25rem)"
          >
            <TabsList
              variant="segmented"
              aria-label="Which ones"
              className="mt-1 mb-2"
            >
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">Unread</TabsTrigger>
              <TabsTrigger value="mentions">Mentions</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      )}
      {shown.length === 0 ? (
        <p className="px-5 pt-6 pb-12 text-center text-sm text-muted-foreground">
          {items.length === 0
            ? empty
            : tab === "mentions"
              ? "Nobody wrote your name"
              : "You've read everything"}
        </p>
      ) : (
        <ul className="px-[calc(var(--look-pad,1.25rem)-0.625rem)] pb-2.5">
          {shown.map((item, index) => {
            const done = given[item.id]
            const unread = isNew(item)
            const under = piled && index > 0
            const row = (
              <div
                className={cn(
                  "relative flex gap-3.5 rounded-2xl px-2.5 py-3 transition-colors duration-150",
                  onOpen && !piled && "hover:bg-foreground/4"
                )}
              >
                <InitialsAvatar name={item.actor} />
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "text-sm leading-5 text-pretty",
                      !unread && "text-muted-foreground"
                    )}
                  >
                    {unread && <span className="sr-only">New: </span>}
                    <span className="font-medium text-foreground">
                      {item.actor}
                    </span>{" "}
                    {onOpen && !piled ? (
                      <button
                        type="button"
                        onClick={() => {
                          markRead(item.id)
                          onOpen(item)
                        }}
                        className="text-start outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
                      >
                        {item.message}
                      </button>
                    ) : (
                      // Breaks its lines like the button does.
                      <span className={cn(onOpen && "inline-block")}>
                        {item.message}
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-[13px] text-muted-foreground">
                    {item.time}
                  </p>
                  {item.answers &&
                    (done ? (
                      <p
                        role="status"
                        className="relative z-10 mt-1.5 flex h-8 items-center gap-3 text-sm"
                      >
                        {done.result}
                        <button
                          type="button"
                          onClick={() => answer(item, null)}
                          className="rounded-md text-muted-foreground underline decoration-foreground/25 underline-offset-4 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          Undo
                        </button>
                      </p>
                    ) : (
                      <div className="relative z-10 mt-1.5 flex flex-wrap gap-2">
                        {item.answers.map((one, place) => (
                          <Button
                            key={one.label}
                            size="sm"
                            variant={place === 0 ? "secondary" : "ghost"}
                            onClick={() => answer(item, one)}
                          >
                            {one.label}
                          </Button>
                        ))}
                      </div>
                    ))}
                </div>
                <span
                  aria-hidden
                  className={cn(
                    "mt-1.5 size-2 shrink-0 rounded-full bg-foreground transition-[opacity,scale] duration-300 motion-reduce:transition-none",
                    !unread && "scale-0 opacity-0"
                  )}
                />
              </div>
            )
            return stacked ? (
              <li
                key={item.id}
                inert={under}
                className={cn(folds, under && folded)}
              >
                <div className="min-h-0 overflow-hidden">{row}</div>
              </li>
            ) : (
              <li key={item.id}>{row}</li>
            )
          })}
        </ul>
      )}
    </>
  )

  const box = {
    "data-snug": "notification-list",
    "data-look": look,
    "data-motion": motion,
    role: "group",
    "aria-labelledby": id,
  }
  if (!stacked)
    return (
      <div {...box} className={cn("surface", className)} {...props}>
        {inside}
      </div>
    )
  const edges = Math.min(2, items.length - 1)
  return (
    <div
      {...box}
      className={cn(
        "group/pile relative isolate transition-[padding] duration-300 ease-snug motion-reduce:transition-none",
        className
      )}
      {...props}
      style={
        {
          "--edges": `${edges * EDGE}px`,
          // Room for the edges, so they are never on top of what comes next.
          paddingBottom: piled ? "var(--edges)" : 0,
          ...props.style,
        } as React.CSSProperties
      }
    >
      <div className="relative surface">
        {inside}
        {canPile &&
          Array.from({ length: edges }, (_, index) => (
            <span
              key={index}
              aria-hidden
              style={
                {
                  "--deep": index + 1,
                  zIndex: -1 - index,
                  insetInline: (index + 1) * 12,
                  translate: `0 ${(piled ? index : -1) * EDGE}px`,
                } as React.CSSProperties
              }
              className={cn(
                "absolute top-full mt-[calc(var(--spread,0px)*var(--deep)*var(--lively)-var(--look-surface-radius,var(--radius-2xl)))] h-[calc(var(--look-surface-radius,var(--radius-2xl))+8px)] surface transition-[translate,margin,opacity] duration-300 ease-snug motion-reduce:transition-none",
                // Each one lies a little deeper in the shade.
                "bg-[oklch(from_var(--look-surface,var(--card))_calc(l-0.035*var(--deep))_c_h)] dark:bg-[oklch(from_var(--look-surface,var(--card))_calc(l+0.035*var(--deep))_c_h)]",
                // The pile spreads a little when you point at it.
                "group-has-[[data-pile]:hover]/pile:[--spread:2px]",
                !piled && "opacity-0"
              )}
            />
          ))}
      </div>
    </div>
  )
}

export {
  NotificationList,
  type NotificationAction,
  type NotificationItem,
  type NotificationListProps,
}
