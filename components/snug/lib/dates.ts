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

/** "Jun 3 to 10", "Jun 28 to Jul 4", "Dec 30, 2026 to Jan 2, 2027". */
export function sayDates({ from, to }: Dates, locale = "en-US") {
  const sameYear = from.getFullYear() === to.getFullYear()
  const say = (date: Date) =>
    date.toLocaleDateString(locale, {
      month: "short",
      day: "numeric",
      ...(!sameYear && { year: "numeric" }),
    })
  if (countDays({ from, to }) === 1) return say(from)
  if (!isEnglish(locale)) {
    // Each language has its own way to write from and to.
    return new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "numeric",
      ...(!sameYear && { year: "numeric" }),
    }).formatRange(from, to)
  }
  const sameMonth = sameYear && from.getMonth() === to.getMonth()
  if (sameMonth && isDayFirst(locale)) return `${from.getDate()} to ${say(to)}`
  return `${say(from)} to ${sameMonth ? to.getDate() : say(to)}`
}
