import { isDayFirst, isEnglish } from "@/components/snug/lib/locale"

export type Dates = { from: Date; to: Date }

/** Midnight, a number of days away. Safe when the clocks change. */
export function addDays(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

/** How many days, counting the first and the last. */
export function countDays({ from, to }: Dates) {
  const day = (date: Date) =>
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  return Math.round((day(to) - day(from)) / 86_400_000) + 1
}

/**
 * The week a day is in, with its number and the year that number belongs to.
 * `first` is the day it starts on, 1 for Monday. Weeks from Monday are counted
 * like ISO 8601 does it: December 28, 2026 is in week 53 of 2026. The others
 * are counted like in America, where week 1 is the one with January 1 in it.
 */
export function weekOf(day: Date, first: 0 | 1 | 6 = 1) {
  const from = addDays(day, -((day.getDay() - first + 7) % 7))
  // The year of its Thursday, or for the others the year of its last day.
  const middle = addDays(from, first === 1 ? 3 : 6)
  const year = middle.getFullYear()
  const days = countDays({ from: new Date(year, 0, 1), to: middle })
  return { from, to: addDays(from, 6), number: Math.ceil(days / 7), year }
}

/** "Jun 3 to 10", "Jun 28 to Jul 4", "Dec 30, 2026 to Jan 2, 2027". */
export function sayDates(
  { from, to }: Dates,
  locale = "en-US",
  /** Leave it to false when the year stands next to it already. */
  showYears = from.getFullYear() !== to.getFullYear()
) {
  const sameYear = from.getFullYear() === to.getFullYear()
  const say = (date: Date) =>
    date.toLocaleDateString(locale, {
      month: "short",
      day: "numeric",
      ...(showYears && { year: "numeric" }),
    })
  if (countDays({ from, to }) === 1) return say(from)
  if (!isEnglish(locale)) {
    if (!sameYear && !showYears) return `${say(from)} – ${say(to)}`
    // Each language has its own way to write from and to.
    return new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "numeric",
      ...(showYears && { year: "numeric" }),
    }).formatRange(from, to)
  }
  const sameMonth = sameYear && from.getMonth() === to.getMonth()
  if (sameMonth && isDayFirst(locale)) return `${from.getDate()} to ${say(to)}`
  return `${say(from)} to ${sameMonth ? to.getDate() : say(to)}`
}
