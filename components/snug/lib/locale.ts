/** What the kit needs to know to write numbers, prices and dates. */
export type LocaleSettings = {
  /** A language and a place, like "en-US", "de-DE" or "ar-EG". */
  locale: string
  /** Three letters, like "USD" or "EUR". */
  currency: string
  /** Stands next to the label of a required field, like "*" or "(Pflichtfeld)". */
  requiredMark: string
}

export const defaultLocale: LocaleSettings = {
  locale: "en-US",
  currency: "USD",
  requiredMark: "*",
}

export const isEnglish = (locale: string) => /^en\b/i.test(locale)

/**
 * Making one of these is slow, and a calendar asks for hundreds. Every month in
 * the kit is a month from January to December, also where Persian or Thai
 * calendars are common, so the words have to be too.
 */
const kept = new Map<string, Intl.DateTimeFormat>()
function dateFormat(locale: string, options: Intl.DateTimeFormatOptions) {
  const name = locale + JSON.stringify(options)
  const found =
    kept.get(name) ??
    new Intl.DateTimeFormat(locale, { calendar: "gregory", ...options })
  kept.set(name, found)
  return found
}

/** Days are kept in UTC, so nobody gets the day before. */
export const formatDay = (
  date: Date,
  options: Intl.DateTimeFormatOptions,
  locale: string
) => dateFormat(locale, { ...options, timeZone: "UTC" }).format(date)

/** The same for dates in the time zone of the reader. */
export const formatDate = (
  date: Date,
  options: Intl.DateTimeFormatOptions,
  locale: string
) => dateFormat(locale, options).format(date)

/** The sign of a currency, and if it goes in front: "$48" but "48 €". */
export function currencySign(locale: string, currency: string) {
  const parts = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).formatToParts(1)
  const at = parts.findIndex((part) => part.type === "currency")
  const number = parts.findIndex((part) => part.type === "integer")
  return {
    // Arabic wraps its sign in marks that nobody sees.
    symbol: (parts[at]?.value ?? currency).replace(/[\u200e\u200f]/g, ""),
    before: at < number,
  }
}

/** What people may type in a number: digits of any language, and marks. */
export const keepNumber = (text: string) =>
  text.replace(/[^\p{Nd}.,'’٫٬\s−-]/gu, "")

/** "$4.50", but "$4" and not "$4.00". */
export const formatMoney = (value: number, locale: string, currency: string) =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    trailingZeroDisplay: "stripIfInteger",
  }).format(value)

/** "today", "morgen", "hace 3 días". */
export const formatDistance = (
  amount: number,
  unit: "day" | "week" | "year",
  locale: string
) =>
  new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(amount, unit)

export const capitalize = (text: string, locale: string) =>
  text.charAt(0).toLocaleUpperCase(locale) + text.slice(1)

/** Reads "1.234,50" in German and "1,234.50" in English as the same number. */
export function readNumber(text: string, locale: string) {
  const parts = new Intl.NumberFormat(locale).formatToParts(12345.6)
  const decimal = parts.find((part) => part.type === "decimal")?.value ?? "."
  const digits = [
    ...new Intl.NumberFormat(locale, { useGrouping: false }).format(9876543210),
  ].reverse()
  // A number pad types a dot everywhere. Only "1.234" can be a thousand.
  if (
    decimal !== "." &&
    /^[^.]*\.(?!\d{3}$)\d*$/.test(text) &&
    !text.includes(decimal)
  )
    text = text.replace(".", decimal)
  // The other way round, "12,5" in English is a decimal, "1,234" isn't.
  if (decimal === "." && /^[^.,]*,(?!\d{3}$)\d+$/.test(text))
    text = text.replace(",", ".")
  return [...text]
    .map((letter) => {
      const digit = digits.indexOf(letter)
      if (digit >= 0) return String(digit)
      if (/\d/.test(letter)) return letter
      if (letter === decimal) return "."
      return letter === "-" || letter === "−" ? "-" : ""
    })
    .join("")
}

/** Does this place write the day before the month? */
export const isDayFirst = (locale: string) => {
  const parts = new Intl.DateTimeFormat(locale).formatToParts(new Date(0))
  const order = parts.map((part) => part.type)
  return order.indexOf("day") < order.indexOf("month")
}

// From the Unicode list of first days. Browsers don't all know it, and a
// server and a browser that disagree would draw two different weeks.
const sunday =
  "AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW"
const saturday = "AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY"

/** The day a week starts on. 0 is Sunday, 1 is Monday. */
export function firstWeekday(locale: string): 0 | 1 | 6 {
  const place = new Intl.Locale(locale).maximize().region ?? ""
  if (sunday.split(" ").includes(place)) return 0
  return saturday.split(" ").includes(place) ? 6 : 1
}

/** Arabic, Hebrew, Persian and a few more. */
export const readsRightToLeft = (locale: string) =>
  /^(ar|he|fa|ur|ps|sd|ug|yi|dv|ckb)\b/i.test(locale)
