"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import {
  FieldBox,
  FieldChoice,
  inputProps,
  inputStyle,
  useEarlyWords,
  useUnread,
} from "@/components/snug/field-box"
import { useLocale } from "@/components/snug/locale-provider"
import type { FieldOptions } from "@/components/snug/text-field"
import { useBothRefs } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import {
  addDays,
  describeDistance,
  fromISO,
  parseDate,
  startOfToday,
  toISO,
} from "@/components/snug/lib/parse-date"
import {
  capitalize,
  firstWeekday,
  formatDay,
  formatDistance,
  isDayFirst,
  isEnglish,
} from "@/components/snug/lib/locale"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type DatePickerProps = Omit<FieldOptions, "error"> & {
  /** A day like "2026-07-10", or an empty string. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  error?: string
  /** Reads 7/10 as October 7. Comes from the language if left out. */
  dayFirst?: boolean
  /** Days that can't be picked, as a list or a function that says yes or no. */
  blocked?: string[] | ((day: string) => boolean)
  /** Only needed to pretend it is another day, e.g. in a demo. */
  today?: string
}

/** Only loads for people who want to see a whole month. */
const loadCalendar = () => import("@/components/snug/calendar")
const Calendar = React.lazy(async () => ({
  default: (await loadCalendar()).Calendar,
}))
/** The calendar counts in the time zone of the reader. */
const toLocal = (date: Date) =>
  new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())

const long = (date: Date, today: Date | undefined, locale: string) =>
  formatDay(
    date,
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      ...(date.getUTCFullYear() !== today?.getUTCFullYear() && {
        year: "numeric",
      }),
    },
    locale
  )

/**
 * Write a date the way you would say it: "tomorrow", "next friday". Or open the
 * month and pick a day.
 */
function DatePicker({
  label,
  error,
  look,
  field,
  fieldSize,
  className,
  id,
  ref,
  disabled,
  name,
  value: given,
  defaultValue = "",
  onValueChange,
  dayFirst: givenDayFirst,
  blocked,
  today: pretend,
  placeholder,
  motion,
  ...props
}: DatePickerProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const { locale } = useLocale()
  const dayFirst = givenDayFirst ?? isDayFirst(locale)
  const own = React.useId()
  const inputId = id ?? own
  const input = React.useRef<HTMLInputElement>(null)
  const both = useBothRefs(input, ref)
  const icon = React.useRef<HTMLButtonElement>(null)
  // What was typed. Null when the field only shows its date.
  const [text, setText] = React.useState<string | null>(null)
  const [value, setValue, root] = useValue(
    given,
    defaultValue,
    onValueChange,
    () => setText(null),
    true
  )
  const [inside, setInside] = React.useState(false)
  // Set on focus, as the server can't know which day it is for you.
  const [today, setToday] = React.useState<Date | null>(
    pretend ? fromISO(pretend) : null
  )
  // The open month. A new round starts it again on the picked day.
  const [month, setMonth] = React.useState({
    open: false,
    keys: false,
    round: 0,
  })
  // Where people went from there, until the day changes.
  const [page, setPage] = React.useState<{ from: string; to: Date }>()

  const enter = () => {
    setInside(true)
    if (!pretend) setToday(startOfToday())
  }

  const date = value ? fromISO(value) : null
  const say = (day: Date) => long(day, today ?? undefined, locale)
  const read = (words: string) =>
    parseDate(words, { today: today ?? undefined, dayFirst, locale })
  const taken = (day: Date) =>
    typeof blocked === "function"
      ? blocked(toISO(day))
      : !!blocked?.includes(toISO(day))

  // Words that aren't a date stay where they are, so you can fix them.
  const words = date ? "" : (text?.trim() ?? "")
  const found = words && today ? read(words) : null
  const example = formatDay(
    new Date(Date.UTC(2026, 6, 10)),
    { month: "long", day: "numeric" },
    locale
  )
  const unread = found
    ? `${say(found)} can't be picked`
    : words && `Not a date yet. Try “${example}”`
  useUnread(inputId, unread)
  const problem = error ?? ((!inside && unread) || undefined)

  // Your browser knows the word for tomorrow in every language.
  const quick = (english: string, days: number) =>
    isEnglish(locale)
      ? english
      : capitalize(formatDistance(days, "day", locale), locale)

  const write = (next: string) => {
    const day = read(next)
    // Early words can be from somebody who is in the next field already.
    const here = document.activeElement === input.current
    if (here && !inside) enter()
    setText(day && !here ? null : next)
    setValue(day && !taken(day) ? toISO(day) : "")
  }
  useEarlyWords(inputId, write)
  const choose = (next: Date) => {
    setValue(toISO(next))
    setText(null)
  }
  /** The next day that is free, one way or the other. */
  const step = (by: number) => {
    for (let days = 1; date && days <= 366; days++) {
      const next = addDays(date, by * days)
      if (!taken(next)) return choose(next)
    }
  }
  // On a touch screen the cursor would bring up the keyboard, over the month.
  const stay = () =>
    (matchMedia("(pointer: coarse)").matches ? icon : input).current?.focus()
  const openMonth = (keys: boolean) =>
    setMonth((now) => ({ open: true, keys, round: now.round + 1 }))
  const closeMonth = () => {
    setMonth((now) => ({ ...now, open: false }))
    // The calendar takes the focus for the day you press, so wait for that.
    requestAnimationFrame(stay)
  }

  // The week around the chosen day.
  const weekStart =
    date && addDays(date, -((date.getUTCDay() - firstWeekday(locale) + 7) % 7))

  return (
    <FieldBox
      ref={root}
      label={label}
      inputId={inputId}
      required={props.required}
      error={problem}
      disabled={disabled}
      look={look}
      field={field}
      fieldSize={fieldSize}
      className={className}
      onFocus={() => {
        if (!inside) enter()
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInside(false)
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !month.open) return
        // A dialog around it stays open.
        event.stopPropagation()
        closeMonth()
      }}
      trailing={
        <Button
          ref={icon}
          variant="ghost"
          size="icon-sm"
          aria-label="Show the month"
          aria-expanded={inside && month.open}
          disabled={disabled}
          className="-me-2 text-muted-foreground"
          onPointerEnter={() => void loadCalendar()}
          onFocus={() => void loadCalendar()}
          // The cursor stays in the field, so you can still write.
          onMouseDown={(event) => event.preventDefault()}
          onClick={(event) => {
            const keys = event.detail === 0
            if (inside && month.open) return closeMonth()
            if (!keys) stay()
            openMonth(keys)
          }}
        >
          <CalendarIcon className="size-4.5" />
        </Button>
      }
      answer={
        today && (
          <>
            <div className="flex min-h-8 flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p aria-live="polite" className="empty:hidden">
                {date && text === null ? (
                  // The field says the day already, so only how far it is.
                  <span className="text-muted-foreground">
                    {capitalize(describeDistance(date, today, locale), locale)}
                  </span>
                ) : date ? (
                  <>
                    <span className="font-medium">{say(date)}</span>
                    <span className="text-muted-foreground">
                      , {describeDistance(date, today, locale)}
                    </span>
                  </>
                ) : (
                  unread && (
                    <span className="text-muted-foreground">{unread}</span>
                  )
                )}
              </p>
              {!words && !date && (
                <div className="flex flex-wrap gap-2">
                  {[
                    { title: quick("Today", 0), days: 0 },
                    { title: quick("Tomorrow", 1), days: 1 },
                    { title: quick("In a week", 7), days: 7 },
                  ].map(({ title, days }) => (
                    <FieldChoice
                      key={title}
                      disabled={taken(addDays(today, days))}
                      className="disabled:pointer-events-none disabled:opacity-35"
                      onClick={() => choose(addDays(today, days))}
                    >
                      {title}
                    </FieldChoice>
                  ))}
                </div>
              )}
              {weekStart && !month.open && (
                <div className="-mx-1 flex gap-0.5 text-xs tabular-nums">
                  {Array.from({ length: 7 }, (_, index) => {
                    const day = addDays(weekStart, index)
                    const chosen = toISO(day) === value
                    return (
                      <button
                        key={index}
                        type="button"
                        tabIndex={-1}
                        aria-label={say(day)}
                        aria-pressed={chosen}
                        disabled={taken(day)}
                        onClick={() => choose(day)}
                        className={cn(
                          "grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/6 hover:text-foreground disabled:pointer-events-none disabled:opacity-35 pointer-coarse:size-9",
                          chosen &&
                            "bg-primary! font-medium text-primary-foreground!"
                        )}
                      >
                        {day.getUTCDate().toLocaleString(locale)}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
            <div
              className={cn(
                "grid transition-[grid-template-rows,visibility] duration-300 ease-snug motion-reduce:transition-none",
                month.open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
              )}
            >
              <div className="-mx-1 min-h-0 overflow-hidden px-1">
                {month.round > 0 && (
                  <React.Suspense fallback={<div className="h-82" />}>
                    <Calendar
                      key={month.round}
                      mode="single"
                      fixedWeeks
                      autoFocus={month.keys}
                      today={toLocal(today)}
                      selected={date ? toLocal(date) : undefined}
                      month={
                        page?.from === value ? page.to : toLocal(date ?? today)
                      }
                      onMonthChange={(to) => setPage({ from: value, to })}
                      disabled={
                        blocked ? (day) => taken(startOfToday(day)) : undefined
                      }
                      onSelect={(_, day) => {
                        choose(startOfToday(day))
                        closeMonth()
                      }}
                      className="mx-auto px-0 pt-3 pb-1"
                    />
                  </React.Suspense>
                )}
              </div>
            </div>
          </>
        )
      }
    >
      <input
        data-motion={motion}
        {...props}
        {...inputProps(inputId, problem, disabled)}
        ref={both}
        type="text"
        autoComplete="off"
        spellCheck={false}
        placeholder={
          placeholder ?? (isEnglish(locale) ? "Try “next friday”" : example)
        }
        value={text ?? (date ? say(date) : "")}
        onFocus={(event) => event.currentTarget.select()}
        onChange={(event) => write(event.target.value)}
        onBlur={() => {
          if (date) setText(null)
        }}
        onKeyDown={(event) => {
          const by = { ArrowUp: 1, ArrowDown: -1 }[event.key]
          if (!by) return
          if (event.altKey) openMonth(true)
          else if (date) step(by)
          else return
          event.preventDefault()
        }}
        className={inputStyle}
      />
      {name && (
        <input type="hidden" disabled={disabled} name={name} value={value} />
      )}
    </FieldBox>
  )
}

export { DatePicker, type DatePickerProps }
