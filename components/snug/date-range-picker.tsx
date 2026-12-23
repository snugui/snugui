"use client"

import * as React from "react"
import { format, parseISO } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { Calendar } from "@/components/snug/calendar"
import { FieldChoice } from "@/components/snug/field-box"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/snug/popover"
import type { FieldOptions } from "@/components/snug/text-field"
import { useBothRefs } from "@/components/snug/hooks/use-focus"
import { useIsMobile } from "@/components/snug/hooks/use-mobile"
import { useValue } from "@/components/snug/hooks/use-value"
import { addDays, countDays, sayDates } from "@/components/snug/lib/dates"
import { cn } from "cn"
import { useLocale } from "@/components/snug/locale-provider"

type DateRangePickerProps = Omit<FieldOptions, "required" | "ref"> & {
  /** What takes the focus. `ref.current.focus()` puts the cursor there. */
  ref?: React.Ref<HTMLButtonElement>
  /** Two days like "2026-07-03". Both are included. */
  value?: DayRange | null
  defaultValue?: DayRange | null
  onValueChange?: (value: DayRange | null) => void
  /** What a day is called, e.g. "night". */
  unit?: "day" | "night"
  /** One press for the usual ones. The start and end count from today. */
  presets?: { label: string; from: number; to: number }[]
  /** Days that can't be picked, as a list or a function that says yes or no. */
  blocked?: string[] | ((day: string) => boolean)
}

/** Days as text, the same as in DatePicker, so no time zone can move them. */
type DayRange = { from: string; to: string }

/** "2026-06-03", the way servers like it. */
const toDay = (date: Date) => format(date, "yyyy-MM-dd")

/** From one day to another, with how long that is. */
function DateRangePicker({
  label,
  error,
  look,
  motion,
  className,
  id,
  ref,
  autoFocus,
  disabled,
  name,
  placeholder = "Add dates",
  value: given,
  defaultValue = null,
  onValueChange,
  unit = "day",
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
  const taken = (date: Date) =>
    Array.isArray(blocked)
      ? blocked.includes(toDay(date))
      : !!blocked?.(toDay(date))
  /** From the start to a day, unless something in there is taken. */
  const reach = (day?: Date) => {
    if (!draft || !day) return
    const { start } = draft
    const range =
      day < start ? { from: day, to: start } : { from: start, to: day }
    const days = Array.from({ length: countDays(range) }, (_, index) =>
      addDays(range.from, index)
    )
    if (!days.some(taken)) return range
  }

  const picked = value && { from: parseISO(value.from), to: parseISO(value.to) }
  const dates = draft
    ? (reach(draft.near) ?? { from: draft.start, to: draft.start })
    : picked
  const point = draft && ((near: Date) => setDraft({ ...draft, near }))
  const count = dates ? countDays(dates) - (unit === "night" ? 1 : 0) : 0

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
        data-look={look}
        data-motion={motion}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        className={cn(
          "flex w-full min-w-0 cursor-(--cursor) items-end gap-3 rounded-[18px] well px-5 pt-3 pb-3.5 text-start transition-[background-color,box-shadow] duration-200 ease-out outline-none not-data-popup-open:not-focus-visible:hover:bg-[color-mix(in_oklab,var(--look-well,transparent),var(--foreground)_6%)] focus-visible:lifted disabled:pointer-events-none disabled:opacity-50 data-popup-open:lifted motion-reduce:transition-none",
          error &&
            "animate-[no_calc(360ms*var(--lively))_ease-in-out] bg-[oklch(0.65_0.17_30/0.08)] dark:bg-[oklch(0.65_0.17_30/0.16)]",
          className
        )}
      >
        <span className="min-w-0 flex-1">
          <span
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
              sayDates(dates, locale)
            ) : (
              <span className="font-normal tracking-normal text-muted-foreground">
                {placeholder}
              </span>
            )}
          </span>
        </span>
        <span className="flex h-7 shrink-0 items-center text-sm text-muted-foreground tabular-nums">
          {count ? (
            `${count} ${unit}${count === 1 ? "" : "s"}`
          ) : (
            <CalendarIcon aria-hidden className="size-4.5" />
          )}
        </span>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={8}
        className="max-h-(--available-height) w-auto max-w-(--available-width) gap-4 overflow-y-auto overscroll-contain rounded-3xl p-5"
      >
        {presets.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {presets.map((one) => (
              <FieldChoice
                key={one.label}
                // Not over a day that is taken. Only a browser knows today.
                disabled={
                  open &&
                  Array.from({ length: one.to - one.from + 1 }, (_, index) =>
                    addDays(new Date(), one.from + index)
                  ).some(taken)
                }
                className="disabled:pointer-events-none disabled:opacity-35"
                onClick={() => {
                  const today = new Date()
                  setValue({
                    from: toDay(addDays(today, one.from)),
                    to: toDay(addDays(today, one.to)),
                  })
                  setOpen(false)
                }}
              >
                {one.label}
              </FieldChoice>
            ))}
          </div>
        )}
        <Calendar
          mode="range"
          autoFocus
          numberOfMonths={mobile ? 1 : 2}
          showOutsideDays={false}
          defaultMonth={picked?.from}
          selected={dates ?? undefined}
          disabled={blocked ? taken : undefined}
          onDayMouseEnter={point}
          onDayFocus={point}
          onSelect={(_, day) => {
            const range = reach(day)
            // The first press is the start. So is one that can't be the end.
            if (!range) return setDraft({ start: day })
            if (unit === "night" && countDays(range) < 2) return
            setValue({ from: toDay(range.from), to: toDay(range.to) })
            setDraft(undefined)
            setOpen(false)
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
