"use client"

import * as React from "react"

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
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
}

/** News for you. Things that need an answer can be answered in place. */
function NotificationList({
  title = "Inbox",
  items,
  onAnswer,
  onOpen,
  onReadAll,
  empty = "Nothing new. Enjoy the quiet.",
  tabs = false,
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

  return (
    <div
      data-snug="notification-list"
      data-look={look}
      data-motion={motion}
      role="group"
      aria-labelledby={id}
      className={cn("surface", className)}
      {...props}
    >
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
        {fresh > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="-me-2"
            onClick={() => {
              markRead(...items.map((item) => item.id))
              onReadAll?.()
            }}
          >
            Mark all read
          </Button>
        )}
      </div>
      {tabs && (
        <Tabs
          value={tab}
          onValueChange={(next) => setTab(next as typeof tab)}
          className="px-(--look-pad,1.25rem) pt-1 pb-2"
        >
          <TabsList variant="segmented" aria-label="Which ones">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="unread">Unread</TabsTrigger>
            <TabsTrigger value="mentions">Mentions</TabsTrigger>
          </TabsList>
        </Tabs>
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
          {shown.map((item) => {
            const done = given[item.id]
            const unread = isNew(item)
            return (
              <li
                key={item.id}
                className={cn(
                  "relative flex gap-3.5 rounded-2xl px-2.5 py-3 transition-colors duration-150",
                  onOpen && "hover:bg-foreground/4"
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
                    {onOpen ? (
                      <button
                        type="button"
                        onClick={() => {
                          markRead(item.id)
                          onOpen(item)
                        }}
                        className="text-start outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
                      >
                        {item.message}
                      </button>
                    ) : (
                      item.message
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
                        {item.answers.map((one, index) => (
                          <Button
                            key={one.label}
                            size="sm"
                            variant={index === 0 ? "secondary" : "ghost"}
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
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export {
  NotificationList,
  type NotificationAction,
  type NotificationItem,
  type NotificationListProps,
}
