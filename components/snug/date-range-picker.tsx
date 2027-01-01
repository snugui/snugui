"use client"

import * as React from "react"
import { format, parseISO } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { Calendar } from "@/components/snug/calendar"
import { FieldChoice, FieldFrame } from "@/components/snug/field-box"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/snug/popover"
import type { FieldOptions } from "@/components/snug/text-field"
import { useBothRefs } from "@/components/snug/hooks/use-focus"
import { useIsMobile } from "@/components/snug/hooks/use-mobile"
import { useValue } from "@/components/snug/hooks/use-value"
import {
  addDays,
  countDays,
  sayDates,
  weekOf,
  type Dates,
} from "@/components/snug/lib/dates"
import {
  capitalize,
  firstWeekday,
  isEnglish,
} from "@/components/snug/lib/locale"
import { cn } from "cn"
import { useLocale } from "@/components/snug/locale-provider"

type DateRangePickerProps = Omit<FieldOptions, "required" | "ref"> & {
  /** What takes the focus. `ref.current.focus()` puts the cursor there. */
  ref?: React.Ref<HTMLButtonElement>
  /** Two days like "2026-07-03". Both are included. */
  value?: DayRange | null
  defaultValue?: DayRange | null
  onValueChange?: (value: DayRange | null) => void
  /** With "night" it counts nights. With "week", one press takes a whole week. */
  unit?: "day" | "night" | "week"
  /**
   * The day a week starts on, 1 for Monday. Comes from the country if left out.
   * Weeks from Monday have the ISO week numbers.
   */
  weekStartsOn?: 0 | 1 | 6
  /** One press for the usual ones. Counted in days from today, or in weeks. */
  presets?: { label: string; from: number; to: number }[]
  /** Days that can't be picked, as a list or a function that says yes or no. */
  blocked?: string[] | ((day: string) => boolean)
}

/** Days as text, the same as in DatePicker, so no time zone can move them. */
type DayRange = { from: string; to: string }

/** "2026-06-03", the way servers like it. */
const toDay = (date: Date) => format(date, "yyyy-MM-dd")

/** "Week 27 of 2026". Your browser knows the word in every language. */
function sayWeek(day: Date, first: 0 | 1 | 6, locale: string) {
  const { number, year } = weekOf(day, first)
  if (isEnglish(locale)) return `Week ${number} of ${year}`
  const words = new Intl.DisplayNames(locale, { type: "dateTimeField" })
  const word = capitalize(words.of("weekOfYear") ?? "", locale)
  return `${word} ${number.toLocaleString(locale)}, ${year.toLocaleString(locale, { useGrouping: false })}`
}

/** Pointing at one day shows the week you would get. */
const wholeWeeks = {
  root: "w-full",
  week: "mt-1 flex w-full [&:has(button:enabled:hover)_[role=gridcell]]:bg-foreground/5 [&_[role=gridcell]]:rounded-none [&_[role=gridcell]:last-child]:rounded-e-full [&_[role=rowheader]+[role=gridcell]]:rounded-s-full",
}

/** From one day to another, with how long that is. */
function DateRangePicker({
  label,
  error,
  look,
  field,
  fieldSize,
  motion,
  className,
  id,
  ref,
  autoFocus,
  disabled,
  name,
  placeholder,
  value: given,
  defaultValue = null,
  onValueChange,
  unit = "day",
  weekStartsOn,
  presets = [],
  blocked,
}: DateRangePickerProps) {
  const { locale } = useLocale()
  const [value, setValue, root] = useValue(given, defaultValue, onValueChange)
  const both = useBothRefs(root, ref)
  const [open, setOpen] = React.useState(false)
  // Between the first and the second press, only the start is picked. The end
  // is where you point, so you see what you would get.
  const [draft, setDraft] = React.useState<{ start: Date; near?: Date }>()
  const mobile = useIsMobile()
  const weekly = unit === "week"
  const firstDay = weekStartsOn ?? firstWeekday(locale)
  const taken = (date: Date) =>
    Array.isArray(blocked)
      ? blocked.includes(toDay(date))
      : !!blocked?.(toDay(date))
  const isFree = (range: Dates) =>
    !Array.from({ length: countDays(range) }, (_, index) =>
      addDays(range.from, index)
    ).some(taken)
  /** From the start to a day, unless something in there is taken. */
  const reach = (day?: Date) => {
    if (!draft || !day) return
    const { start } = draft
    const range =
      day < start ? { from: day, to: start } : { from: start, to: day }
    if (isFree(range)) return range
  }
  const finish = (range: Dates) => {
    setValue({ from: toDay(range.from), to: toDay(range.to) })
    setDraft(undefined)
    setOpen(false)
  }

  /** What a shortcut stands for. Only a browser knows today. */
  const fromToday = (one: { from: number; to: number }) => {
    const [from, to] = [one.from, one.to].map((count) =>
      addDays(new Date(), weekly ? count * 7 : count)
    ) as [Date, Date]
    return weekly
      ? { from: weekOf(from, firstDay).from, to: weekOf(to, firstDay).to }
      : { from, to }
  }

  const picked = value && { from: parseISO(value.from), to: parseISO(value.to) }
  const dates = draft
    ? (reach(draft.near) ?? { from: draft.start, to: draft.start })
    : picked
  const point = draft && ((near: Date) => setDraft({ ...draft, near }))
  const days = dates ? countDays(dates) : 0
  const count = weekly
    ? Math.round(days / 7)
    : days - (unit === "night" ? 1 : 0)
  // One week has a number. More of them are counted.
  const week = weekly && count === 1

  const frame = React.useRef<HTMLSpanElement>(null)
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        setDraft(undefined)
      }}
    >
      <PopoverTrigger
        ref={both}
        id={id}
        autoFocus={autoFocus}
        data-snug="date-range-picker"
        data-box="box"
        data-look={look}
        data-field={field}
        data-field-size={fieldSize}
        data-invalid={error ? "" : undefined}
        data-motion={motion}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        className={cn(
          "relative isolate flex w-full min-w-0 cursor-(--cursor) items-end gap-3 rounded-[18px] well px-5 pt-3 pb-3.5 text-start transition-[background-color,box-shadow] duration-200 ease-out outline-none not-data-popup-open:not-focus-visible:hover:bg-[color-mix(in_oklab,var(--look-well,transparent),var(--foreground)_6%)] focus-visible:lifted disabled:pointer-events-none disabled:opacity-50 data-popup-open:lifted motion-reduce:transition-none",
          error &&
            "animate-[no_calc(360ms*var(--lively))_ease-in-out] bg-[oklch(0.65_0.17_30/0.08)] dark:bg-[oklch(0.65_0.17_30/0.16)]",
          className
        )}
      >
        <FieldFrame ref={frame} />
        <span data-box="words" className="min-w-0 flex-1">
          <span
            data-box="name"
            className={cn(
              "mb-0.5 block text-xs leading-4",
              error ? "text-negative" : "text-muted-foreground"
            )}
          >
            {error && <span className="sr-only">{label}: </span>}
            {error ?? label}
          </span>
          <span className="block h-7 truncate text-base/7 font-medium tracking-[-0.01em]">
            {dates ? (
              sayDates(dates, locale, week ? false : undefined)
            ) : (
              <span
                data-box="hint"
                className="font-normal tracking-normal text-muted-foreground"
              >
                {placeholder ?? (weekly ? "Pick a week" : "Add dates")}
              </span>
            )}
          </span>
        </span>
        <span className="flex h-7 shrink-0 items-center text-sm text-muted-foreground tabular-nums">
          {week ? (
            sayWeek(dates!.from, firstDay, locale)
          ) : count > 0 ? (
            `${count} ${unit}${count === 1 ? "" : "s"}`
          ) : (
            <CalendarIcon aria-hidden className="size-4.5" />
          )}
        </span>
      </PopoverTrigger>
      <PopoverContent
        anchor={frame}
        align="start"
        sideOffset={8}
        className="max-h-(--available-height) w-auto max-w-(--available-width) gap-4 overflow-y-auto overscroll-contain rounded-3xl p-5"
      >
        {presets.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {presets.map((one) => (
              <FieldChoice
                key={one.label}
                // Not over a day that is taken.
                disabled={open && !isFree(fromToday(one))}
                className="disabled:pointer-events-none disabled:opacity-35"
                onClick={() => finish(fromToday(one))}
              >
                {one.label}
              </FieldChoice>
            ))}
          </div>
        )}
        <Calendar
          mode="range"
          autoFocus
          numberOfMonths={mobile || weekly ? 1 : 2}
          showOutsideDays={weekly}
          showWeekNumber={weekly}
          weekStartsOn={firstDay}
          classNames={weekly ? wholeWeeks : undefined}
          defaultMonth={picked?.from}
          selected={dates ?? undefined}
          disabled={
            blocked
              ? (day) => (weekly ? !isFree(weekOf(day, firstDay)) : taken(day))
              : undefined
          }
          onDayMouseEnter={point}
          onDayFocus={point}
          onSelect={(_, day) => {
            if (weekly) return finish(weekOf(day, firstDay))
            const range = reach(day)
            // The first press is the start. So is one that can't be the end.
            if (!range) return setDraft({ start: day })
            if (unit === "night" && countDays(range) < 2) return
            finish(range)
          }}
        />
      </PopoverContent>
      {/* Two days, so two values: "stay.from" and "stay.to". */}
      {name && value && (
        <>
          <input
            type="hidden"
            disabled={disabled}
            name={`${name}.from`}
            value={value.from}
          />
          <input
            type="hidden"
            disabled={disabled}
            name={`${name}.to`}
            value={value.to}
          />
        </>
      )}
    </Popover>
  )
}

export { DateRangePicker, type DateRangePickerProps, type DayRange }
