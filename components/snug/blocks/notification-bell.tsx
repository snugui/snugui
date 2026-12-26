"use client"

import * as React from "react"
import { BellIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import {
  NotificationList,
  type NotificationAction,
  type NotificationItem,
  type NotificationListProps,
} from "@/components/snug/notification-list"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/snug/popover"
import { cn } from "cn"

type NotificationBellProps = Omit<NotificationListProps, "look" | "stacked">

/** A bell for the top of your app. It counts what is new, and opens the list. */
export function NotificationBell({
  items,
  onAnswer,
  onOpen,
  onReadAll,
  className,
  ...props
}: NotificationBellProps) {
  const [open, setOpen] = React.useState(false)
  const [read, setRead] = React.useState<string[]>([])
  const [given, setGiven] = React.useState<Record<string, NotificationAction>>(
    {}
  )
  // An answer can be undone until the list closes. After that it is settled.
  const [settled, setSettled] = React.useState<typeof given>({})
  const markRead = (...ids: string[]) =>
    setRead((all) => [...new Set([...all, ...ids])])

  const shown: NotificationItem[] = items.map((item) => {
    const answer = settled[item.id]
    return {
      ...item,
      unread: item.unread && !read.includes(item.id),
      ...(answer && {
        answers: undefined,
        message: (
          <>
            {item.message}. {answer.result}
          </>
        ),
      }),
    }
  })
  const fresh = shown.filter((item) => item.unread).length

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) setSettled(given)
      }}
    >
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label={
              fresh ? `Notifications, ${fresh} new` : "Notifications, all read"
            }
            className={cn("relative", className)}
          />
        }
      >
        <BellIcon />
        {fresh > 0 && (
          <span
            aria-hidden
            className="absolute end-0.5 top-0.5 grid h-4 min-w-4 animate-in place-items-center rounded-full bg-foreground px-1 text-[10px] leading-none font-medium text-background tabular-nums ring-2 ring-background duration-200 zoom-in-50 motion-reduce:animate-none"
          >
            {fresh > 9 ? "9+" : fresh}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        aria-label="Notifications"
        className="w-[min(24rem,calc(100vw-1.5rem))] gap-0 overflow-hidden p-0"
      >
        <NotificationList
          items={shown}
          className="max-h-[min(32rem,70svh)] overflow-y-auto rounded-none border-0 bg-transparent shadow-none"
          onReadAll={() => {
            markRead(...items.map((item) => item.id))
            onReadAll?.()
          }}
          onAnswer={(item, answer) => {
            setGiven((all) => {
              const next = { ...all }
              if (answer) next[item.id] = answer
              else delete next[item.id]
              return next
            })
            if (answer) markRead(item.id)
            onAnswer?.(item, answer)
          }}
          onOpen={
            onOpen &&
            ((item) => {
              markRead(item.id)
              // Most of the time this leads to another page.
              setOpen(false)
              setSettled(given)
              onOpen(item)
            })
          }
          {...props}
        />
      </PopoverContent>
    </Popover>
  )
}
