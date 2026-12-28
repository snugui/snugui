"use client"

import * as React from "react"
import { PlusIcon } from "lucide-react"

import { Card } from "@/components/snug/card"
import { Checkbox } from "@/components/snug/checkbox"
import { useToday } from "@/components/snug/hooks/use-browser"
import { useGlide } from "@/components/snug/hooks/use-glide"
import { isDayFirst } from "@/components/snug/lib/locale"
import { fromISO, parseDate, toISO } from "@/components/snug/lib/parse-date"
import { cn } from "cn"
import { useLocale } from "@/components/snug/locale-provider"

export type Task = {
  id: string
  title: string
  done?: boolean
  /** A day like "2026-07-10". */
  day?: string
}

type TodoListProps = {
  title?: string
  tasks: Task[]
  onTasksChange: (tasks: Task[]) => void
  /** Only needed to pretend it is another day. */
  today?: string
  className?: string
}

/** Tasks are kept, so it has to be new the next time too. */
const newId = () => `new-${Date.now()}`

/** "Call Nina next friday" is a task for that day. The last words that make a date win. */
function split(text: string, today: Date, locale: string) {
  const reading = { today, locale, dayFirst: isDayFirst(locale) }
  const words = text.trim().split(/\s+/)
  for (let count = Math.min(5, words.length - 1); count > 0; count--) {
    const last = words.slice(-count).join(" ")
    const day = parseDate(last.replace(/^(on|by) /i, ""), reading)
    if (day)
      return {
        title: words
          .slice(0, -count)
          .join(" ")
          .replace(/ (on|by)$/i, ""),
        day: toISO(day),
      }
  }
  return { title: text.trim(), day: undefined }
}

/** Write a task the way you think it, day included. */
export function TodoList({
  title = "To do",
  tasks,
  onTasksChange,
  today: pretend,
  className,
}: TodoListProps) {
  const { locale } = useLocale()
  const [text, setText] = React.useState("")
  // The server can't know what day it is for the reader.
  const today = fromISO(useToday(pretend))
  const found = today && text.trim() ? split(text, today, locale) : undefined
  const say = (iso: string) =>
    today && iso === toISO(today)
      ? "Today"
      : (fromISO(iso) ?? new Date(0)).toLocaleDateString(locale, {
          weekday: "short",
          month: "short",
          day: "numeric",
          timeZone: "UTC",
        })
  const rows = useGlide<HTMLUListElement>()
  const open = tasks.filter((task) => !task.done).length
  const sorted = tasks.toSorted(
    (a, b) =>
      Number(!!a.done) - Number(!!b.done) ||
      (a.day ?? "9").localeCompare(b.day ?? "9")
  )

  return (
    <Card className={cn("gap-0 pt-5 pb-3", className)}>
      <div className="flex items-baseline justify-between px-5">
        <h2 className="text-base font-medium tracking-[-0.01em]">{title}</h2>
        <span aria-live="polite" className="text-muted-foreground">
          {open ? `${open} left` : "All done"}
        </span>
      </div>
      <form
        className="mx-3 mt-3 flex items-center gap-3 rounded-xl px-2 focus-within:bg-foreground/4 focus-within:outline-2 focus-within:outline-ring"
        onSubmit={(event) => {
          event.preventDefault()
          if (!found?.title) return
          onTasksChange([...tasks, { id: newId(), ...found }])
          setText("")
        }}
      >
        <PlusIcon
          aria-hidden
          className="size-5 shrink-0 text-muted-foreground"
        />
        <input
          aria-label="New task"
          placeholder="Try “Call Nina next friday”"
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground md:text-[15px]"
        />
        <span aria-live="polite" className="shrink-0 font-medium">
          {found?.day && say(found.day)}
        </span>
      </form>
      <ul ref={rows} className="px-3">
        {sorted.map((task) => (
          <li
            key={task.id}
            data-glide={task.id}
            className="relative flex min-h-11 items-center gap-3 rounded-xl px-2 py-2 hover:bg-foreground/4"
          >
            <Checkbox
              id={task.id}
              checked={!!task.done}
              onCheckedChange={(done) =>
                onTasksChange(
                  tasks.map((one) =>
                    one.id === task.id ? { ...one, done } : one
                  )
                )
              }
            />
            <label
              htmlFor={task.id}
              className={cn(
                "min-w-0 flex-1 text-[15px] leading-5 transition-colors duration-200 after:absolute after:inset-0",
                task.done && "text-muted-foreground line-through"
              )}
            >
              {task.title}
            </label>
            {task.day && !task.done && (
              <span
                className={cn(
                  "shrink-0 text-muted-foreground",
                  today && task.day < toISO(today) && "text-negative"
                )}
              >
                {today && task.day < toISO(today) ? "Late, " : ""}
                {say(task.day)}
              </span>
            )}
          </li>
        ))}
      </ul>
    </Card>
  )
}
