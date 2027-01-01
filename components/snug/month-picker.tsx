"use client"

import * as React from "react"
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import {
  FieldBox,
  FieldChoice,
  inputProps,
  inputStyle,
} from "@/components/snug/field-box"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/snug/popover"
import { useLocale } from "@/components/snug/locale-provider"
import type { FieldOptions } from "@/components/snug/text-field"
import { useToday } from "@/components/snug/hooks/use-browser"
import { useValue } from "@/components/snug/hooks/use-value"
import { formatDay, isEnglish } from "@/components/snug/lib/locale"
import { cn } from "cn"

type SharedProps = Omit<FieldOptions, "required" | "ref"> & {
  /** What takes the focus. `ref.current.focus()` puts the cursor there. */
  ref?: React.Ref<HTMLButtonElement>
  /** The first and the last month, like "2026-06". */
  min?: string
  max?: string
}

type MonthPickerProps = SharedProps & {
  /** Like "2026-06". */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

type MonthRange = { from: string; to: string }

type MonthRangePickerProps = SharedProps & {
  /** Both months are included, like { from: "2026-01", to: "2026-06" }. */
  value?: MonthRange | null
  defaultValue?: MonthRange | null
  onValueChange?: (value: MonthRange | null) => void
  /** One press for the usual ones. */
  presets?: ({ label: string } & MonthRange)[]
}

const toDate = (month: string) => new Date(`${month}-01T00:00:00Z`)

/** The field, and the year that opens. Both pickers are made of it. */
function YearBox({
  label,
  said,
  start,
  open,
  onOpenChange,
  stateOf,
  onPick,
  onPoint,
  min,
  max,
  placeholder,
  error,
  id,
  ref,
  autoFocus,
  disabled,
  look,
  field,
  fieldSize,
  motion,
  className,
  root,
  above,
  below,
  ...props
}: Omit<SharedProps, "name"> & {
  root: React.Ref<HTMLDivElement>
  "data-snug": string
  /** What is picked, in words. */
  said: string
  /** The month to open at. */
  start?: string
  open: boolean
  onOpenChange: (open: boolean) => void
  stateOf: (month: string) => "end" | "between" | undefined
  onPick: (month: string) => void
  onPoint?: (month?: string) => void
  above?: React.ReactNode
  below?: React.ReactNode
}) {
  const { locale } = useLocale()
  const own = React.useId()
  const inputId = id ?? own
  const [turned, setTurned] = React.useState<number>()
  const today = useToday()
  // Closed on the server, so there it doesn't matter which year it is.
  const year =
    turned ?? Number((start || max || min || today || "2000").slice(0, 4))
  const out = (month: string) =>
    (!!min && month < min) || (!!max && month > max)
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next)
        setTurned(undefined)
      }}
    >
      <FieldBox
        {...props}
        ref={root}
        label={label}
        inputId={inputId}
        error={error}
        disabled={disabled}
        look={look}
        field={field}
        fieldSize={fieldSize}
        motion={motion}
        className={cn("relative", className)}
        trailing={<CalendarIcon className="size-4.5 text-muted-foreground" />}
      >
        <PopoverTrigger
          {...inputProps(inputId, error, disabled)}
          ref={ref}
          autoFocus={autoFocus}
          data-box={said ? undefined : "hint"}
          className={cn(
            inputStyle,
            "truncate text-start after:absolute after:inset-0 after:rounded-[18px]",
            !said && "font-normal tracking-normal text-muted-foreground"
          )}
        >
          {said || placeholder}
        </PopoverTrigger>
      </FieldBox>
      <PopoverContent align="start" sideOffset={20} className="w-72 p-3">
        {above}
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="The year before"
            disabled={out(`${year - 1}-12`)}
            onClick={() => setTurned(year - 1)}
          >
            <ChevronLeftIcon />
          </Button>
          <span aria-live="polite" className="font-medium tabular-nums">
            {year}
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="The year after"
            disabled={out(`${year + 1}-01`)}
            onClick={() => setTurned(year + 1)}
          >
            <ChevronRightIcon />
          </Button>
        </div>
        <div
          className="grid grid-cols-3 gap-1"
          onPointerLeave={() => onPoint?.(undefined)}
        >
          {Array.from({ length: 12 }, (_, index) => {
            const month = `${year}-${String(index + 1).padStart(2, "0")}`
            const state = stateOf(month)
            const say = (options: Intl.DateTimeFormatOptions) =>
              formatDay(toDate(month), options, locale)
            return (
              <button
                key={month}
                type="button"
                aria-label={say({ month: "long", year: "numeric" })}
                aria-pressed={!!state}
                disabled={out(month)}
                onClick={() => onPick(month)}
                onPointerEnter={() => onPoint?.(month)}
                onFocus={() => onPoint?.(month)}
                className={cn(
                  "h-11 rounded-xl text-sm transition-colors duration-150 outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-35",
                  state === "between" && "bg-foreground/7",
                  state === "end" &&
                    "bg-primary font-medium text-primary-foreground hover:bg-primary"
                )}
              >
                {say({ month: "short" })}
              </button>
            )
          })}
        </div>
        {below}
      </PopoverContent>
    </Popover>
  )
}

/** A whole month, for reports and cards. No day to worry about. */
function MonthPicker({
  value: given,
  defaultValue = "",
  onValueChange,
  name,
  placeholder = "Pick a month",
  ...props
}: MonthPickerProps) {
  const { locale } = useLocale()
  const [open, setOpen] = React.useState(false)
  const [value, setValue, root] = useValue(given, defaultValue, onValueChange)
  return (
    <>
      <YearBox
        {...props}
        root={root}
        data-snug="month-picker"
        placeholder={placeholder}
        said={
          value &&
          formatDay(toDate(value), { month: "long", year: "numeric" }, locale)
        }
        start={value}
        open={open}
        onOpenChange={setOpen}
        stateOf={(month) => (month === value ? "end" : undefined)}
        onPick={(month) => {
          setValue(month)
          setOpen(false)
        }}
      />
      {name && (
        <input
          type="hidden"
          disabled={props.disabled}
          name={name}
          value={value}
        />
      )}
    </>
  )
}

/** "January to June 2026", "Nov 2025 to Feb 2026". */
function sayRange({ from, to }: MonthRange, locale: string) {
  const [first, last] = [toDate(from), toDate(to)]
  const say = (date: Date, options: Intl.DateTimeFormatOptions) =>
    formatDay(date, options, locale)
  const full = { month: "long", year: "numeric" } as const
  if (from === to) return say(first, full)
  if (!isEnglish(locale))
    return new Intl.DateTimeFormat(locale, {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).formatRange(first, last)
  return from.slice(0, 4) === to.slice(0, 4)
    ? `${say(first, { month: "long" })} to ${say(last, full)}`
    : `${say(first, { ...full, month: "short" })} to ${say(last, { ...full, month: "short" })}`
}

/** From one month to another, with how many that are. */
function MonthRangePicker({
  value: given,
  defaultValue = null,
  onValueChange,
  presets = [],
  name,
  placeholder = "Pick the months",
  ...props
}: MonthRangePickerProps) {
  const { locale } = useLocale()
  const [open, setOpen] = React.useState(false)
  // The first press waits here for the second one.
  const [first, setFirst] = React.useState<string>()
  const [pointed, setPointed] = React.useState<string>()
  const [value, setValue, root] = useValue(
    given,
    defaultValue,
    onValueChange,
    () => setFirst(undefined)
  )
  const inOrder = (one: string, two: string) =>
    one < two ? { from: one, to: two } : { from: two, to: one }
  const shown = first ? inOrder(first, pointed ?? first) : value
  const length = shown
    ? (Number(shown.to.slice(0, 4)) - Number(shown.from.slice(0, 4))) * 12 +
      Number(shown.to.slice(5)) -
      Number(shown.from.slice(5)) +
      1
    : 0
  const finish = (range: MonthRange) => {
    setValue(range)
    setFirst(undefined)
    setOpen(false)
  }
  return (
    <>
      <YearBox
        {...props}
        root={root}
        data-snug="month-range-picker"
        placeholder={placeholder}
        said={value ? sayRange(value, locale) : ""}
        start={value?.to}
        open={open}
        onOpenChange={(next) => {
          setOpen(next)
          setFirst(undefined)
          setPointed(undefined)
        }}
        stateOf={(month) =>
          !shown || month < shown.from || month > shown.to
            ? undefined
            : month === shown.from || month === shown.to
              ? "end"
              : "between"
        }
        onPoint={setPointed}
        onPick={(month) =>
          first ? finish(inOrder(first, month)) : setFirst(month)
        }
        above={
          presets.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pb-1">
              {presets.map(({ label, from, to }) => (
                <FieldChoice
                  key={label}
                  selected={!first && value?.from === from && value.to === to}
                  onClick={() => finish({ from, to })}
                >
                  {label}
                </FieldChoice>
              ))}
            </div>
          )
        }
        below={
          <p
            aria-live="polite"
            className="border-t border-foreground/7 px-1 pt-2.5 text-muted-foreground"
          >
            {first && (!pointed || pointed === first)
              ? "And the last month?"
              : length
                ? `${length} ${length === 1 ? "month" : "months"}`
                : "Press the first month"}
          </p>
        }
      />
      {name && value && (
        <>
          <input
            type="hidden"
            disabled={props.disabled}
            name={`${name}.from`}
            value={value.from}
          />
          <input
            type="hidden"
            disabled={props.disabled}
            name={`${name}.to`}
            value={value.to}
          />
        </>
      )}
    </>
  )
}

export {
  MonthPicker,
  MonthRangePicker,
  type MonthPickerProps,
  type MonthRange,
  type MonthRangePickerProps,
}
