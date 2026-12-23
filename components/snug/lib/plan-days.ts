import {
  addDays,
  addMonths,
  addYears,
  differenceInCalendarDays,
  isValid,
  parseISO,
} from "date-fns"

import { isEnglish } from "@/components/snug/lib/locale"
import { toClock } from "@/components/snug/lib/parse-time"

/** A plan. Its day and time are what the clock on the wall says: no zones. */
export type CalendarEvent = {
  id: string
  title: string
  /** A day like "2026-06-12". */
  day: string
  /** The last day, for things that take longer than one. */
  until?: string
  /** Like "14:30". Leave it out for the whole day. */
  time?: string
  /** In minutes. */
  length?: number
  /** Comes back every day, week, month or year. */
  repeat?: "day" | "week" | "month" | "year"
  /** The last day it may come back on. Forever when left out. */
  repeatUntil?: string
  /** Events of one kind share a color. */
  color?: 1 | 2 | 3 | 4 | 5
  note?: string
}

/** What changes when a plan moves. Save `{ ...event, ...next }`. */
export type CalendarMove = {
  /** The new first day, like "2026-06-12". */
  day: string
  /** The new last day, for a plan that takes more than one. */
  until?: string
  /** The new last day to come back on, for a plan that repeats. */
  repeatUntil?: string
  /** The new start, like "14:30", for a plan with a time. */
  time?: string
  /** In minutes. Only when it got longer or shorter. */
  length?: number
}

/** Where a plan would go: a day, and for some a time or a length too. */
export type PlanPlace = { day: string; time?: string; length?: number }

export type PlacedEvent = {
  event: CalendarEvent
  /** From 0 to 6. */
  from: number
  to: number
  lane: number
  startsHere: boolean
  endsHere: boolean
}

const two = (number: number) => String(number).padStart(2, "0")

/** "2026-06-12". The one of date-fns brings eight kilobytes of words along. */
export const iso = (date: Date) =>
  `${String(date.getFullYear()).padStart(4, "0")}-${two(date.getMonth() + 1)}-${two(date.getDate())}`

/** "14:30" is 870 minutes after midnight. */
export const minutes = (time: string) => {
  const [hour, minute] = time.split(":").map(Number)
  return hour! * 60 + (minute || 0)
}

// Making one is slow, and a full month writes hundreds of times.
const clocks = new Map<string, Intl.DateTimeFormat>()
const clockOf = (locale: string) => {
  const known = clocks.get(locale)
  if (known) return known
  const made = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  })
  clocks.set(locale, made)
  return made
}

/** "2 pm", "2:30 pm". Places with a 24 hour clock get "14:30". */
export const sayTime = (total: number, locale = "en-US") => {
  const written = clockOf(locale)
  if (!isEnglish(locale) || !written.resolvedOptions().hour12)
    return written.format(new Date(total * 60_000))
  const hour = Math.floor(total / 60) % 24
  const minute = Math.round(total % 60)
  const clock = `${hour % 12 || 12}${minute ? `:${String(minute).padStart(2, "0")}` : ""}`
  return `${clock} ${hour < 12 ? "am" : "pm"}`
}

export const onDay = (event: CalendarEvent, day: string) =>
  event.day <= day && (event.until ?? event.day) >= day

/** Has a place among the hours. All others are bars across their days. */
export const isTimed = (event: CalendarEvent) => !!event.time && !event.until

/** When it starts, in minutes after midnight, and how long it takes. */
export const startOf = (event: CalendarEvent) =>
  event.time ? minutes(event.time) : 0
export const lengthOf = (event: CalendarEvent) => event.length ?? 60

/** Whole days first, then from early to late. */
export const byTime = (one: CalendarEvent, two: CalendarEvent) =>
  (one.time ? minutes(one.time) : -1) - (two.time ? minutes(two.time) : -1)

/** Long ones first, then by time, so the week is easy to read. */
export function byImportance(one: CalendarEvent, two: CalendarEvent) {
  const long = (event: CalendarEvent) =>
    event.until
      ? differenceInCalendarDays(parseISO(event.until), parseISO(event.day))
      : 0
  return (
    long(two) - long(one) ||
    one.day.localeCompare(two.day) ||
    byTime(one, two) ||
    one.title.localeCompare(two.title)
  )
}

/** Gives each event of a week its own line, so nothing lies on top. */
export function placeWeek(events: CalendarEvent[], start: Date): PlacedEvent[] {
  const first = iso(start)
  const last = iso(addDays(start, 6))
  const taken: boolean[][] = []
  return events
    .filter((event) => event.day <= last && (event.until ?? event.day) >= first)
    .toSorted(byImportance)
    .map((event) => {
      const until = event.until ?? event.day
      const from =
        event.day < first
          ? 0
          : differenceInCalendarDays(parseISO(event.day), start)
      const to =
        until > last ? 6 : differenceInCalendarDays(parseISO(until), start)
      const days = Array.from({ length: to - from + 1 }, (_, i) => from + i)
      let lane = 0
      while (days.some((day) => taken[lane]?.[day])) lane++
      taken[lane] ??= []
      for (const day of days) taken[lane]![day] = true
      return {
        event,
        from,
        to,
        lane,
        startsHere: event.day >= first,
        endsHere: until <= last,
      }
    })
}

/** Splits a day into columns where times overlap. */
export function placeDay(events: CalendarEvent[]) {
  const timed = events
    .filter((event) => event.time)
    .map((event) => {
      const start = minutes(event.time!)
      return { event, start, end: start + Math.max(20, event.length ?? 60) }
    })
    .toSorted((a, b) => a.start - b.start || b.end - a.end)
  const placed: ((typeof timed)[number] & { column: number; of: number })[] = []
  let group: typeof placed = []
  let ends = -1
  const close = () => {
    const of = Math.max(0, ...group.map((one) => one.column)) + 1
    for (const one of group) placed.push({ ...one, of })
    group = []
  }
  for (const one of timed) {
    if (one.start >= ends) {
      close()
      ends = -1
    }
    let column = 0
    while (
      group.some((other) => other.column === column && other.end > one.start)
    )
      column++
    group.push({ ...one, column, of: 1 })
    ends = Math.max(ends, one.end)
  }
  close()
  return placed
}

// No month or year is longer than this many days.
const longest = { day: 1, week: 7, month: 31, year: 366 }

/**
 * The plans between two days, both included. One that repeats comes back as a
 * copy for each of its days, with the same id and a `day` of its own. A 31st
 * lands on the last day of a shorter month, and February 29 on the 28th.
 */
export function repeatPlans(events: CalendarEvent[], from: string, to: string) {
  return events.flatMap((event) => {
    const { repeat, repeatUntil } = event
    const start = parseISO(event.day)
    // A server can send anything. What can't repeat is there once.
    if (!repeat || !longest[repeat] || !isValid(start))
      return event.day <= to && (event.until ?? event.day) >= from
        ? [event]
        : []
    const long = event.until
      ? Math.max(0, differenceInCalendarDays(parseISO(event.until), start))
      : 0
    // Leaves out the times long ago, so an old plan costs nothing.
    const gone = differenceInCalendarDays(parseISO(from), start) - long
    const copies: CalendarEvent[] = []
    let count = Math.max(0, Math.floor(gone / longest[repeat]) - 1)
    for (; ; count++) {
      const day =
        repeat === "month"
          ? addMonths(start, count)
          : repeat === "year"
            ? addYears(start, count)
            : addDays(start, count * longest[repeat])
      const key = iso(day)
      // Written this way, it also ends when there is no last day at all.
      if (!(key <= to)) break
      // Its own first day always counts, whatever the end says.
      if (count > 0 && repeatUntil && key > repeatUntil) break
      const copy = { ...event, day: key }
      if (event.until) copy.until = iso(addDays(day, long))
      if ((copy.until ?? key) >= from) copies.push(copy)
    }
    return copies
  })
}

/**
 * What to save after a plan went to another day or time. `was` is the day of
 * the copy that moved, so a plan that repeats moves as a whole. Nothing comes
 * back when it is where it was.
 */
export function movePlan(
  event: CalendarEvent,
  was: string,
  to: PlanPlace
): CalendarMove | undefined {
  const by = differenceInCalendarDays(parseISO(to.day), parseISO(was))
  const time = event.time && (to.time ?? event.time)
  const length = to.length ?? event.length
  if (!by && time === event.time && length === event.length) return
  const later = (day: string) => iso(addDays(parseISO(day), by))
  const next: CalendarMove = { day: later(event.day) }
  if (by && event.until) next.until = later(event.until)
  if (by && event.repeatUntil) next.repeatUntil = later(event.repeatUntil)
  if (time) next.time = time
  if (length !== event.length) next.length = length
  return next
}

/**
 * A new plan where a free hour was pressed. It starts on the half hour before
 * and takes at least one step, until its lower edge is pulled.
 */
export const startPlan = (day: string, minute: number): CalendarEvent => ({
  id: "",
  title: "",
  day,
  time: toClock(Math.floor(minute / 30) * 30),
  length: STEP,
})

/** Plans land on the quarter of an hour. */
const STEP = 15
const snap = (total: number) => Math.round(total / STEP) * STEP
const within = (value: number, from: number, to: number) =>
  Math.max(from, Math.min(value, to))
const shift = (day: string, by: number) => iso(addDays(parseISO(day), by))

/**
 * Where a plan lands when it is let go. `over` is the day under the pointer,
 * with the minute when that is among the hours. `grip` is how far into the
 * plan it was taken, and `hours` are the first and the last one on screen.
 */
export function dropPlan(
  event: CalendarEvent,
  over: { day: string; minutes?: number },
  grip: { days: number; minutes: number },
  hours: [from: number, to: number]
): PlanPlace {
  const day = shift(over.day, -grip.days)
  // Over a day without hours, a plan keeps the time it has.
  if (!isTimed(event) || over.minutes === undefined) return { day }
  const last = hours[1] * 60 - Math.max(STEP, lengthOf(event))
  const start = within(snap(over.minutes - grip.minutes), hours[0] * 60, last)
  return { day, time: toClock(start) }
}

/** How long a plan takes when its lower edge is let go at this minute. */
export const stretchPlan = (event: CalendarEvent, minute: number) => ({
  day: event.day,
  length: Math.max(STEP, snap(minute) - startOf(event)),
})

/**
 * Where an arrow key takes a plan: a day to the side, a week up or down. With
 * `hours` on screen, up and down are a quarter of an hour. With `longer` they
 * change how long it takes. Nothing comes back for a key that does nothing.
 */
export function nudgePlan(
  event: CalendarEvent,
  key: string,
  { longer, hours }: { longer: boolean; hours: boolean }
): PlanPlace | undefined {
  const { day } = event
  const down = { ArrowUp: -1, ArrowDown: 1 }[key]
  const on = { ArrowLeft: -1, ArrowRight: 1 }[key]
  const start = startOf(event)
  const length = Math.max(STEP, lengthOf(event))
  if (longer) {
    if (!down || !isTimed(event)) return
    return { day, length: within(length + down * STEP, STEP, 1440 - start) }
  }
  if (on) return { day: shift(day, on) }
  if (!down) return
  if (!hours || !isTimed(event)) return { day: shift(day, down * 7) }
  return { day, time: toClock(within(start + down * STEP, 0, 1440 - length)) }
}
