"use client"

import * as React from "react"

import {
  FieldBox,
  FieldChoice,
  inputProps,
  inputStyle,
} from "@/components/snug/field-box"
import { useLocale } from "@/components/snug/locale-provider"
import type { FieldOptions } from "@/components/snug/text-field"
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
  /** Only needed to pretend it is another day, e.g. in a demo. */
  today?: string
}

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

/** Write a date the way you would say it: "tomorrow", "next friday". */
function DatePicker({
  label,
  error,
  look,
  className,
  id,
  disabled,
  name,
  value: given,
  defaultValue = "",
  onValueChange,
  dayFirst: givenDayFirst,
  today: pretend,
  placeholder = "Try “next friday”",
  motion,
  ...props
}: DatePickerProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const { locale } = useLocale()
  const dayFirst = givenDayFirst ?? isDayFirst(locale)
  const own = React.useId()
  const inputId = id ?? own
  // What was typed. Null when the field only shows its date.
  const [text, setText] = React.useState<string | null>(null)
  const [value, setValue, root] = useValue(
    given,
    defaultValue,
    onValueChange,
    () => setText(null),
    true
  )
  const [focused, setFocused] = React.useState(false)
  // Set on focus, as the server can't know which day it is for you.
  const [today, setToday] = React.useState<Date | null>(
    pretend ? fromISO(pretend) : null
  )

  const enter = () => {
    setFocused(true)
    if (!pretend) setToday(startOfToday())
  }

  const date = value ? fromISO(value) : null
  // Words that aren't a date stay where they are, so you can fix them.
  const unclear = !focused && !date && !!text?.trim()
  const problem =
    error ?? (unclear ? "Not a date yet. Try “july 10”" : undefined)

  // Your browser knows the word for tomorrow in every language.
  const quick = (english: string, days: number) =>
    isEnglish(locale)
      ? english
      : capitalize(formatDistance(days, "day", locale), locale)

  const choose = (next: Date) => {
    setValue(toISO(next))
    setText(long(next, today ?? undefined, locale))
  }

  // The week around the chosen day.
  const weekStart =
    date && addDays(date, -((date.getUTCDay() - firstWeekday(locale) + 7) % 7))

  return (
    <FieldBox
      ref={root}
      label={label}
      inputId={inputId}
      error={problem}
      disabled={disabled}
      look={look}
      className={className}
      answer={
        today && (
          <div aria-live="polite">
            {date ? (
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <span>
                  <span className="font-medium">
                    {long(date, today, locale)}
                  </span>
                  <span className="text-muted-foreground">
                    , {describeDistance(date, today, locale)}
                  </span>
                </span>
                <div className="-mx-1 flex gap-0.5 text-xs tabular-nums">
                  {Array.from({ length: 7 }, (_, index) => {
                    const day = addDays(weekStart!, index)
                    const chosen = toISO(day) === value
                    return (
                      <button
                        key={index}
                        type="button"
                        tabIndex={-1}
                        aria-label={long(day, today, locale)}
                        aria-pressed={chosen}
                        onClick={() => choose(day)}
                        className={cn(
                          "grid size-7 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/6 hover:text-foreground",
                          chosen &&
                            "bg-primary! font-medium text-primary-foreground!"
                        )}
                      >
                        {day.getUTCDate().toLocaleString(locale)}
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : text?.trim() ? (
              <span className="text-muted-foreground">
                Not a date yet. “July 10” or “in 3 weeks” would work
              </span>
            ) : (
              <div className="flex flex-wrap gap-2">
                {[
                  [quick("Today", 0), 0],
                  [quick("Tomorrow", 1), 1],
                  [quick("In a week", 7), 7],
                ].map(([title, days]) => (
                  <FieldChoice
                    key={title}
                    onClick={() => choose(addDays(today, Number(days)))}
                  >
                    {title}
                  </FieldChoice>
                ))}
              </div>
            )}
          </div>
        )
      }
    >
      <input
        data-motion={motion}
        {...props}
        {...inputProps(inputId, problem, disabled)}
        type="text"
        autoComplete="off"
        placeholder={placeholder}
        value={text ?? (date ? long(date, today ?? undefined, locale) : "")}
        onFocus={(event) => {
          enter()
          setText(event.currentTarget.value)
          event.currentTarget.select()
        }}
        onChange={(event) => {
          const next = event.target.value
          // On a page from a server, people can be here before React is.
          if (!focused) enter()
          setText(next)
          const read = parseDate(next, {
            today: today ?? undefined,
            dayFirst,
            locale,
          })
          setValue(read ? toISO(read) : "")
        }}
        onBlur={() => {
          setFocused(false)
          if (date) setText(null)
        }}
        onKeyDown={(event) => {
          const step = { ArrowUp: 1, ArrowDown: -1 }[event.key]
          if (!step || !date) return
          event.preventDefault()
          choose(addDays(date, step))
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
