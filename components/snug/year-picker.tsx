"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/snug/popover"
import type { FieldOptions } from "@/components/snug/text-field"
import { useToday } from "@/components/snug/hooks/use-browser"
import { useValue } from "@/components/snug/hooks/use-value"
import { readKey } from "@/components/snug/lib/direction"
import {
  capitalize,
  formatDistance,
  isEnglish,
} from "@/components/snug/lib/locale"
import { plainDigits } from "@/components/snug/lib/plain-words"
import { cn } from "cn"

type YearPickerProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "type" | "min" | "max"
> &
  FieldOptions & {
    /** A number like 2026, or null while there is none. */
    value?: number | null
    /** The year to start with, if you don't keep the value yourself. */
    defaultValue?: number | null
    /** Gets the new year, or null while the field can't be read. */
    onValueChange?: (value: number | null) => void
    /** The first year people can pick. */
    min?: number
    /** The last year people can pick. */
    max?: number
    /** Years that can't be picked, as a list or a function that says yes or no. */
    blocked?: number[] | ((year: number) => boolean)
    /** Only needed to pretend it is another day, e.g. in a demo. */
    today?: string
  }

/** Two decades fit on a page, in rows of five. So 1990 always starts a row. */
const PAGE = 20
const ROW = 5

/** Type the year, two digits are enough. Or open the years and press one. */
function YearPicker({
  label,
  error,
  look,
  field,
  fieldSize,
  motion,
  className,
  id,
  disabled,
  name,
  value: given,
  defaultValue = null,
  onValueChange,
  min,
  max,
  blocked,
  today: pretend,
  placeholder,
  ...props
}: YearPickerProps) {
  const { locale } = useLocale()
  const own = React.useId()
  const inputId = id ?? own
  const grid = React.useRef<HTMLDivElement>(null)
  // What was typed. Null when the field only shows its year.
  const [text, setText] = React.useState<string | null>(null)
  const [value, setValue, root] = useValue(
    given,
    defaultValue,
    onValueChange,
    () => setText(null),
    true
  )
  const [inside, setInside] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  // Where people went in the open years: the page, and the year with the focus.
  const [page, setPage] = React.useState<number>()
  const [at, setAt] = React.useState<number>()
  // Empty on the server, which can't know which year it is for you.
  const now = Number(useToday(pretend).slice(0, 4)) || 2000

  const first = min ?? 1000
  const last = max ?? 9999
  const isFree = (year: number) =>
    year >= first &&
    year <= last &&
    !(typeof blocked === "function" ? blocked(year) : blocked?.includes(year))
  /** The next free year, one way or the other. Or as far as it goes. */
  const reach = (from: number, by: number) => {
    for (let year = from + by; year >= first && year <= last; year += by)
      if (isFree(year)) return year
    const way = Math.sign(by)
    for (
      let year = way > 0 ? last : first;
      (from - year) * way < 0;
      year -= way
    )
      if (isFree(year)) return year
  }
  /** The free year that is closest to this one. */
  const nearest = (year: number) => {
    const near = Math.min(last, Math.max(first, year))
    if (isFree(near)) return near
    const [back, on] = [reach(near, -1) ?? near, reach(near, 1) ?? near]
    return isFree(back) && (near - back <= on - near || !isFree(on)) ? back : on
  }
  const start = nearest(now)

  const say = (year: number) =>
    year.toLocaleString(locale, { useGrouping: false })
  const far = (year: number) =>
    capitalize(formatDistance(year - now, "year", locale), locale)

  /** "1998", "’98" or "1998年". Two digits are the closest year that is free. */
  const read = (words: string) => {
    const digits = plainDigits(words).match(/^\D*(\d{4}|\d{2})\D*$/)?.[1]
    if (!digits || digits.length === 4) return digits ? Number(digits) : null
    const same = now - (now % 100) + Number(digits)
    const all = [same, same - 100, same + 100].sort(
      (one, two) => Math.abs(one - now) - Math.abs(two - now)
    )
    return all.find(isFree) ?? all[0]!
  }

  const words = text?.trim() ?? ""
  const found = text === null ? value : words ? read(words) : null
  const wrong =
    found === null
      ? words && `Not a year yet. Try “${say(start)}”`
      : isFree(found)
        ? ""
        : found < first
          ? `${say(first)} is the first year you can pick`
          : found > last
            ? `${say(last)} is the last year you can pick`
            : `${say(found)} can't be picked`
  useUnread(inputId, wrong)
  // Half a year is no mistake while you are still writing it.
  const problem = error ?? ((!inside && !open && wrong) || undefined)

  const keep = (year: number | null) => {
    if (year !== value) setValue(year)
  }
  const choose = (year: number) => {
    keep(year)
    setText(null)
  }
  const write = (next: string) => {
    const year = read(next)
    setText(next)
    // "20" can still become 2026, so two digits wait until you are done.
    keep(year && isFree(year) && /\p{Nd}{4}/u.test(next) ? year : null)
  }
  useEarlyWords(inputId, write)
  const finish = () => {
    if (found !== null && isFree(found)) choose(found)
  }

  // The last decade people can pick is the second one on its page.
  const end = max ?? Math.max(now, first + 10)
  const pageOf = (year: number) => {
    const from = end - (end % 10) - 10
    return from + Math.floor((year - from) / PAGE) * PAGE
  }
  const from = page ?? pageOf(value ?? start)
  const years = Array.from({ length: PAGE }, (_, index) => from + index)
  // One stop for the Tab key: where you were, what is picked, or this year.
  const stop =
    [at, value, start].find(
      (year) => year && years.includes(year) && isFree(year)
    ) ?? years.find(isFree)

  const show = (next: boolean) => {
    if (next) finish()
    setPage(undefined)
    setAt(undefined)
    setOpen(next)
  }
  const turn = (by: number) => {
    setPage(from + by)
    setAt(undefined)
  }
  const go = (year?: number) => {
    if (!year) return
    // The year can be on another page, so that page has to be there first.
    flushSync(() => {
      setPage(pageOf(year))
      setAt(year)
    })
    grid.current?.querySelector<HTMLElement>("[tabindex='0']")?.focus()
  }

  const quick = [
    { year: now, title: isEnglish(locale) ? "This year" : far(now) },
    { year: now - 1, title: isEnglish(locale) ? "Last year" : far(now - 1) },
  ].filter(({ year }) => isFree(year))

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
      motion={motion}
      className={className}
      trailing={
        <Popover open={open} onOpenChange={show}>
          <PopoverTrigger
            disabled={disabled}
            // The field would open for the focus and move the button away, just
            // before you let go of it.
            onMouseDown={(event) => event.preventDefault()}
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Show the years"
                className="-me-2 text-muted-foreground"
              />
            }
          >
            <CalendarIcon className="size-4.5" />
          </PopoverTrigger>
          <PopoverContent
            align="end"
            alignOffset={-12}
            sideOffset={20}
            initialFocus={() =>
              grid.current?.querySelector<HTMLElement>("[tabindex='0']")
            }
            className="w-76 gap-1.5 p-3"
          >
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="The years before"
                disabled={from <= first}
                onClick={() => turn(-PAGE)}
              >
                <ChevronLeftIcon />
              </Button>
              <span aria-live="polite" className="font-medium tabular-nums">
                <bdi>
                  {isEnglish(locale)
                    ? `${from} to ${from + PAGE - 1}`
                    : `${say(from)} – ${say(from + PAGE - 1)}`}
                </bdi>
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="The years after"
                disabled={from + PAGE > last}
                onClick={() => turn(PAGE)}
              >
                <ChevronRightIcon />
              </Button>
            </div>
            <div
              ref={grid}
              role="group"
              aria-label={label}
              className="grid grid-cols-5 gap-0.5"
              onKeyDown={(event) => {
                const free = years.filter(isFree)
                const year = {
                  ArrowRight: () => reach(stop!, 1),
                  ArrowLeft: () => reach(stop!, -1),
                  ArrowDown: () => reach(stop!, ROW),
                  ArrowUp: () => reach(stop!, -ROW),
                  PageDown: () => reach(stop!, PAGE),
                  PageUp: () => reach(stop!, -PAGE),
                  Home: () => free[0],
                  End: () => free.at(-1),
                }[readKey(event)]
                if (!year) return
                event.preventDefault()
                go(year())
              }}
            >
              {years.map((year) => (
                <button
                  key={year}
                  type="button"
                  tabIndex={year === stop ? 0 : -1}
                  aria-pressed={year === value}
                  aria-current={year === now ? "date" : undefined}
                  disabled={!isFree(year)}
                  onFocus={() => setAt(year)}
                  onClick={() => {
                    choose(year)
                    show(false)
                  }}
                  className={cn(
                    "h-10 rounded-xl text-sm tabular-nums transition-colors duration-150 outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-35 motion-reduce:transition-none",
                    year === now &&
                      "font-semibold shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_18%,transparent)]",
                    year === value &&
                      "bg-primary font-medium text-primary-foreground shadow-none hover:bg-primary"
                  )}
                >
                  {say(year)}
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      }
      answer={
        <div className="flex min-h-8 items-center">
          {found !== null && !wrong ? (
            <p aria-live="polite">
              {/* The field says all four digits already, or it is said here. */}
              {text !== null && found !== value && (
                <span className="font-medium">{say(found)}, </span>
              )}
              <span className="text-muted-foreground">
                {text !== null && found !== value
                  ? formatDistance(found - now, "year", locale)
                  : far(found)}
              </span>
            </p>
          ) : words ? (
            <p aria-live="polite" className="text-muted-foreground">
              {wrong}
            </p>
          ) : quick.length ? (
            <div className="flex flex-wrap gap-2">
              {quick.map(({ year, title }) => (
                <FieldChoice key={year} onClick={() => choose(year)}>
                  {title}
                </FieldChoice>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">
              Two digits are enough, like {say(start).slice(-2)}
            </p>
          )}
        </div>
      }
    >
      <input
        autoComplete="off"
        {...props}
        {...inputProps(inputId, problem, disabled)}
        type="text"
        inputMode="numeric"
        placeholder={placeholder ?? say(start)}
        value={text ?? (value === null ? "" : say(value))}
        onFocus={(event) => {
          setInside(true)
          event.currentTarget.select()
          props.onFocus?.(event)
        }}
        onChange={(event) => {
          // On a page from a server, people can be here before React is.
          setInside(true)
          write(event.target.value)
          props.onChange?.(event)
        }}
        onBlur={(event) => {
          setInside(false)
          finish()
          props.onBlur?.(event)
        }}
        onKeyDown={(event) => {
          props.onKeyDown?.(event)
          if (event.key === "Enter") finish()
          const by = { ArrowUp: 1, ArrowDown: -1 }[event.key]
          if (!by) return
          event.preventDefault()
          if (event.altKey) return show(true)
          const next = found === null ? start : reach(found, by)
          if (next && isFree(next)) choose(next)
        }}
        className={cn(inputStyle, "tabular-nums")}
      />
      {name && (
        <input
          type="hidden"
          disabled={disabled}
          name={name}
          value={value ?? ""}
        />
      )}
    </FieldBox>
  )
}

export { YearPicker, type YearPickerProps }
