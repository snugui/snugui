import {
  formatDay,
  formatDistance,
  isEnglish,
  readNumber,
} from "@/components/snug/lib/locale"

/** Dates here are plain days, kept at midnight UTC so time zones can't move them. */
const DAY = 86_400_000

const months = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
]
const weekdays = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
]
const numbers: Record<string, number> = {
  a: 1,
  an: 1,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
}

export const addDays = (date: Date, count: number) =>
  new Date(date.getTime() + count * DAY)

/** Today, as the person looking at the screen sees it. */
export function startOfToday(now = new Date()) {
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
}

export const toISO = (date: Date) => date.toISOString().slice(0, 10)

export function fromISO(text: string) {
  const date = new Date(`${text}T00:00:00Z`)
  return Number.isNaN(date.getTime()) ? null : date
}

/** Refuses days that don't exist, like February 30. */
function makeDate(year: number, month: number, day: number) {
  const date = new Date(Date.UTC(year, month, day))
  return date.getUTCMonth() === month && date.getUTCDate() === day ? date : null
}

/** A month later, but never past the end of a shorter month. */
function addMonths(date: Date, count: number) {
  const first = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + count, 1)
  )
  const last = new Date(
    Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)
  ).getUTCDate()
  return new Date(
    first.getTime() + (Math.min(date.getUTCDate(), last) - 1) * DAY
  )
}

const find = (list: string[], word: string) =>
  word.length < 3 ? -1 : list.findIndex((name) => name.startsWith(word))

/** Without a year, people mean the next time that day comes around. */
function upcoming(today: Date, month: number, day: number) {
  const year = today.getUTCFullYear()
  const date = makeDate(year, month, day)
  if (date && date >= today) return date
  // Leap days can be a few years away.
  for (let ahead = 1; ahead <= 8; ahead++) {
    const later = makeDate(year + ahead, month, day)
    if (later) return later
  }
  return null
}

const fullYear = (text: string) =>
  text.length === 2 ? 2000 + Number(text) : Number(text)

/** "10. Juli" becomes "10 july", so one reader is enough for all languages. */
function toEnglish(text: string, locale: string) {
  const names: [own: string, english: string][] = []
  const add = (own: string, english: string) =>
    names.push([own.toLowerCase().replace(/\.$/, ""), english])
  for (const style of ["long", "short"] as const) {
    months.forEach((name, index) => {
      const date = new Date(Date.UTC(2026, index, 1))
      add(formatDay(date, { month: style }, locale), name)
      // Some languages change the name of the month next to a day.
      const next = new Intl.DateTimeFormat(locale, {
        day: "numeric",
        month: style,
        timeZone: "UTC",
      })
        .formatToParts(date)
        .find((part) => part.type === "month")
      if (next) add(next.value, name)
    })
    weekdays.forEach((name, index) =>
      // February 1, 2026 was a Sunday.
      add(
        formatDay(
          new Date(Date.UTC(2026, 1, 1 + index)),
          { weekday: style },
          locale
        ),
        name
      )
    )
  }
  add(formatDistance(0, "day", locale), "today")
  add(formatDistance(1, "day", locale), "tomorrow")
  add(formatDistance(-1, "day", locale), "yesterday")
  add(formatDistance(1, "week", locale), "next week")
  // Long names first, or "mar" would eat the start of "martes".
  names.sort((one, two) => two[0].length - one[0].length)

  let words = [...text.toLowerCase()]
    .map((letter) =>
      /\p{Nd}/u.test(letter) ? readNumber(letter, locale) : letter
    )
    .join("")
    .replace(/(\d)\s*[年月년월]\s*(?=\d)/g, "$1-")
    .replace(/(\d)\s*[日일].*$/, "$1")
    .replace(/(\d)\.(?=\s|$)/g, "$1")
    .replace(/\bde\b/g, " ")
  for (const [own, english] of names) {
    if (!own || /^\d/.test(own)) continue
    const at = words.indexOf(own)
    if (at < 0) continue
    const alone = (letter?: string) => !letter || !/\p{L}/u.test(letter)
    if (!alone(words[at - 1]) || !alone(words[at + own.length])) continue
    words = `${words.slice(0, at)} ${english} ${words.slice(at + own.length)}`
  }
  return words.trim()
}

/**
 * Understands dates the way people write them: "tomorrow", "next friday",
 * "in 3 weeks", "july 10", "7/10". Returns null when it isn't sure.
 */
export function parseDate(
  text: string,
  {
    today = startOfToday(),
    dayFirst = false,
    locale = "en-US",
  }: {
    today?: Date
    /** Reads 7/10 as October 7. */
    dayFirst?: boolean
    /** Also reads the names of months and days in this language. */
    locale?: string
  } = {}
): Date | null {
  const words = (isEnglish(locale) ? text : toEnglish(text, locale))
    .toLowerCase()
    .replace(/(\d)(st|nd|rd|th)\b/g, "$1")
    .replace(/[,،]/g, " ")
    .replace(/\b(on|the|of|at)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    // "friday july 10" says the same as "july 10".
    .replace(/^(sun|mon|tue|wed|thu|fri|sat)[a-z]* (?=.*\d)/, "")
  if (!words) return null

  if (words === "today" || words === "now") return today
  if (words === "tomorrow" || words === "tmr") return addDays(today, 1)
  if (words === "day after tomorrow") return addDays(today, 2)
  if (words === "yesterday") return addDays(today, -1)
  if (words === "next week") return addDays(today, 7)
  if (words === "next month") return addMonths(today, 1)
  if (words === "next year") return addMonths(today, 12)
  if (words === "end month" || words === "end this month") {
    return addDays(
      new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + 1, 1)),
      -1
    )
  }

  // "in 3 weeks", "3 weeks", "a month from now"
  const span = words.match(
    /^(?:in )?(\d{1,3}|[a-z]+) (day|week|month|year)s?(?: from (?:now|today))?$/
  )
  if (span) {
    const count = numbers[span[1]!] ?? Number(span[1])
    if (Number.isNaN(count)) return null
    if (span[2] === "day") return addDays(today, count)
    if (span[2] === "week") return addDays(today, count * 7)
    return addMonths(today, span[2] === "month" ? count : count * 12)
  }

  // "friday" is the coming one. "next friday" is the one in the week after this.
  const named = words.match(/^(this |next )?([a-z]+)$/)
  const weekday = named ? find(weekdays, named[2]!) : -1
  if (named && weekday >= 0) {
    const now = today.getUTCDay()
    if (named[1] === "next ") {
      const nextMonday = addDays(today, (8 - now) % 7 || 7)
      return addDays(nextMonday, (weekday + 6) % 7)
    }
    return addDays(today, (weekday - now + 7) % 7 || 7)
  }

  const iso = words.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/)
  if (iso) return makeDate(+iso[1]!, +iso[2]! - 1, +iso[3]!)

  const slashed = words.match(
    /^(\d{1,2})[/.-](\d{1,2})(?:[/.-](\d{4}|\d{2}))?$/
  )
  if (slashed) {
    let [month, day] = [+slashed[1]!, +slashed[2]!]
    // 25/12 can only be read one way.
    if (dayFirst ? day <= 12 : month > 12) [month, day] = [day, month]
    return slashed[3]
      ? makeDate(fullYear(slashed[3]), month - 1, day)
      : upcoming(today, month - 1, day)
  }

  const monthFirst = words.match(/^([a-z]+)\.? (\d{1,2})(?: (\d{4}))?$/)
  const dayBefore = words.match(/^(\d{1,2}) ([a-z]+)\.?(?: (\d{4}))?$/)
  const [, name, number, year] =
    monthFirst ??
    (dayBefore ? ["", dayBefore[2], dayBefore[1], dayBefore[3]] : [])
  const month = name ? find(months, name) : -1
  if (month >= 0) {
    return year
      ? makeDate(Number(year), month, Number(number))
      : upcoming(today, month, Number(number))
  }
  return null
}

/** "Today", "in 10 days", "3 days ago". */
export function describeDistance(date: Date, today: Date, locale = "en-US") {
  const days = Math.round((date.getTime() - today.getTime()) / DAY)
  if (!isEnglish(locale)) return formatDistance(days, "day", locale)
  if (days === 0) return "today"
  if (days === 1) return "tomorrow"
  if (days === -1) return "yesterday"
  return days > 0 ? `in ${days} days` : `${-days} days ago`
}

/** How old someone is, in whole years. Below zero is a day still to come. */
export function countYears(from: Date, to: Date) {
  const had =
    to.getUTCMonth() > from.getUTCMonth() ||
    (to.getUTCMonth() === from.getUTCMonth() &&
      to.getUTCDate() >= from.getUTCDate())
  return to.getUTCFullYear() - from.getUTCFullYear() - (had ? 0 : 1)
}

/**
 * Reads a birthday. It needs a year, and "7/3/90" is in 1990: nobody is born
 * in 2090 yet.
 */
export function readBirthday(
  text: string,
  options: { today?: Date; dayFirst?: boolean; locale?: string } = {}
) {
  const today = options.today ?? startOfToday()
  const long = /\p{Nd}{4}/u.test(text)
  const short = /\p{Nd}\D+\p{Nd}+\D+\p{Nd}{2}\s*$/u.test(text)
  if (!long && !short) return null
  const date = parseDate(text, { ...options, today })
  if (!date || long || date <= today) return date
  return new Date(
    Date.UTC(date.getUTCFullYear() - 100, date.getUTCMonth(), date.getUTCDate())
  )
}
