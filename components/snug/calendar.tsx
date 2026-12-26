"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { cn } from "cn"
import {
  DayPicker,
  getDefaultClassNames,
  type CustomComponents,
  type DayButton,
  type DropdownProps,
} from "react-day-picker"

import { Button, buttonVariants } from "@/components/snug/button"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDownIcon,
} from "lucide-react"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@/components/snug/select"
import { useToday } from "@/components/snug/hooks/use-browser"
import { useLocale } from "@/components/snug/locale-provider"
import {
  firstWeekday,
  formatDate,
  isEnglish,
} from "@/components/snug/lib/locale"
import type { Motion } from "@/components/snug/lib/motion"

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale: given,
  formatters,
  labels,
  components,
  motion,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
} & { /** How lively it is. The nearest setting wins. */ motion?: Motion }) {
  const defaultClassNames = getDefaultClassNames()
  const { locale } = useLocale()
  const say = (date: Date, options: Intl.DateTimeFormatOptions) =>
    formatDate(date, options, given?.code ?? locale)
  const day = useToday()
  const first = props.weekStartsOn ?? firstWeekday(given?.code ?? locale)
  const today = props.today ?? (day ? new Date(`${day}T00:00`) : undefined)
  // Without a month to show, a server can't know which one. It keeps the place.
  const waiting = !today && !props.month && !props.defaultMonth

  return (
    <DayPicker
      key={waiting ? "waiting" : "ready"}
      showOutsideDays={showOutsideDays}
      className={cn(
        "group/calendar p-4 [--cell-radius:9999px] [--cell-size:--spacing(9)] in-data-[snug=popover-content]:p-0",
        waiting && "invisible",
        className
      )}
      captionLayout={captionLayout}
      locale={given}
      weekStartsOn={first}
      // Weeks from Monday are ISO weeks, the first one has January 4 in it. The
      // others are counted like in America, from the week with January 1.
      firstWeekContainsDate={first === 1 ? 4 : 1}
      formatters={{
        formatCaption: (date) => say(date, { month: "long", year: "numeric" }),
        formatMonthDropdown: (date) => say(date, { month: "short" }),
        formatWeekdayName: (date) => say(date, { weekday: "short" }),
        formatDay: (date) => date.getDate().toLocaleString(locale),
        ...formatters,
      }}
      labels={{
        // What a screen reader says for each day.
        labelDayButton: (date, { today, selected }) =>
          [
            say(date, { dateStyle: "full" }),
            today && "today",
            selected && "picked",
          ]
            .filter(Boolean)
            .join(", "),
        ...(!isEnglish(locale) && {
          labelWeekday: (date) => say(date, { weekday: "long" }),
          labelGrid: (date) => say(date, { month: "long", year: "numeric" }),
        }),
        ...labels,
      }}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
          "relative flex flex-col gap-4 md:flex-row",
          defaultClassNames.months
        ),
        month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
        nav: cn(
          "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
          defaultClassNames.nav
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          "size-(--cell-size) p-0 select-none aria-disabled:opacity-50",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
          defaultClassNames.dropdowns
        ),
        caption_label: cn(
          "font-medium select-none",
          captionLayout === "label"
            ? "text-[15px] tracking-[-0.01em]"
            : "flex items-center gap-1 rounded-(--cell-radius) text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground",
          defaultClassNames.caption_label
        ),
        month_grid: cn("w-full border-collapse", defaultClassNames.month_grid),
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "flex-1 rounded-(--cell-radius) text-xs font-normal text-muted-foreground select-none",
          defaultClassNames.weekday
        ),
        week: cn("mt-1 flex w-full", defaultClassNames.week),
        week_number_header: cn(
          "w-(--cell-size) select-none",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "text-[0.8rem] text-muted-foreground select-none",
          defaultClassNames.week_number
        ),
        day: cn(
          "group/day relative aspect-square h-full w-full rounded-(--cell-radius) p-0 text-center select-none",
          defaultClassNames.day
        ),
        // The grey reaches from the first day to the next one in its row. At the
        // edge of a week, or with only one day, there is nothing to reach.
        range_start: cn(
          "relative isolate z-0 after:absolute after:inset-y-0 after:end-0 after:w-1/2 after:bg-foreground/6 last:after:hidden has-data-[range-end=true]:after:hidden",
          defaultClassNames.range_start
        ),
        range_middle: cn(
          "rounded-none bg-foreground/6",
          defaultClassNames.range_middle
        ),
        range_end: cn(
          "relative isolate z-0 after:absolute after:inset-y-0 after:start-0 after:w-1/2 after:bg-foreground/6 has-data-[range-start=true]:after:hidden",
          props.showWeekNumber ? "nth-2:after:hidden" : "first:after:hidden",
          defaultClassNames.range_end
        ),
        today: cn(
          "[&_button]:font-semibold [&_button:not([data-range-start=true],[data-range-end=true],[data-selected-single=true])]:shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_18%,transparent)]",
          defaultClassNames.today
        ),
        outside: cn(
          "text-muted-foreground aria-selected:text-muted-foreground",
          defaultClassNames.outside
        ),
        disabled: cn(
          "text-muted-foreground opacity-50",
          defaultClassNames.disabled
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{ ...pieces, ...components }}
      data-motion={motion}
      {...props}
      today={today ?? new Date(0)}
    />
  )
}

// Outside of the calendar, or every press would build all of them again.
const arrows = {
  left: ChevronLeftIcon,
  right: ChevronRightIcon,
  up: ChevronDownIcon,
  down: ChevronDownIcon,
}
const pieces: Partial<CustomComponents> = {
  Root: ({ rootRef, ...props }) => (
    <div data-snug="calendar" ref={rootRef} {...props} />
  ),
  Chevron: ({ className, orientation = "down" }) => {
    const Arrow = arrows[orientation]
    return <Arrow className={cn("size-4", className)} />
  },
  DayButton: CalendarDayButton,
  Dropdown: CalendarDropdown,
  WeekNumber: ({ children, week, ...props }) => {
    // Not for the page, only for you if you make your own.
    void week
    return (
      <td {...props}>
        <div className="flex h-full min-h-(--cell-size) w-(--cell-size) items-center justify-center text-center">
          {children}
        </div>
      </td>
    )
  },
}

/** The month or the year in the title. A press opens all of them. */
function CalendarDropdown({
  options = [],
  value,
  onChange,
  disabled,
  "aria-label": label,
}: DropdownProps) {
  return (
    <Select
      value={Number(value)}
      disabled={disabled}
      onValueChange={(next) =>
        // The calendar only reads the value of it.
        onChange?.({
          target: { value: String(next) },
        } as React.ChangeEvent<HTMLSelectElement>)
      }
    >
      <SelectPrimitive.Trigger
        aria-label={label}
        // Above the bar with the two arrows, which reaches over the title.
        className="relative flex h-8 cursor-(--cursor) items-center gap-1 rounded-(--cell-radius) ps-2.5 pe-2 text-sm font-medium tabular-nums transition-colors duration-150 outline-none hover:bg-foreground/6 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 data-popup-open:bg-foreground/6 motion-reduce:transition-none"
      >
        {options.find((one) => one.value === Number(value))?.label}
        <ChevronDownIcon
          aria-hidden
          className="size-3.5 text-muted-foreground"
        />
      </SelectPrimitive.Trigger>
      <SelectContent alignItemWithTrigger={false} className="max-h-72 min-w-28">
        <SelectGroup>
          {options.map((one) => (
            <SelectItem
              key={one.value}
              value={one.value}
              disabled={one.disabled}
              className="tabular-nums"
            >
              {one.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}: React.ComponentProps<typeof DayButton>) {
  const defaultClassNames = getDefaultClassNames()

  const ref = React.useRef<HTMLButtonElement>(null)
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus()
  }, [modifiers.focused])

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.isoDate}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 rounded-(--cell-radius) border-0 leading-none font-normal text-inherit group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-2 group-data-[focused=true]/day:ring-ring data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-transparent data-[range-middle=true]:text-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground dark:hover:text-foreground [&>span]:text-xs [&>span]:opacity-70",
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  )
}

export { Calendar, CalendarDayButton }
