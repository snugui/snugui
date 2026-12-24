import { formatDistance, isEnglish } from "@/components/snug/lib/locale"
import { makeTranslator, plainDigits } from "@/components/snug/lib/plain-words"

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

/** What people say that the browser doesn't know, as "their words=our words". */
const said: Record<string, string> = {
  en: `in=in; ago=ago; from after=after; before=before; the on of by due=the;
    this this_coming=this; next nxt coming following=next;
    last past previous=last; end last_day eom=end; start beginning=start;
    weekend=weekend; first=1; couple a_couple=2; fortnight a_fortnight=2 week;
    from_now from_today later=in; now tonight=in 0 day;
    tmr tmrw tmw tomoro=in 1 day; day_after_tomorrow=in 2 day;
    day_before_yesterday=2 day ago; d=day; w wk wks=week; m=month; y yr yrs=year;
    christmas_eve xmas_eve=december 24; christmas xmas=december 25;
    new_years_eve=december 31; new_year new_years new_years_day=january 1;
    valentines valentines_day=february 14; halloween=october 31`,
  de: `am der des dem den=the; kommende kommenden=next; nach=after;
    diese diesen dieser=this; ende=end; anfang=start; monats=month;
    monatsende=end month; jahresende=end year; wochenende=weekend;
    heiligabend=december 24; weihnachten=december 25; silvester=december 31;
    neujahr=january 1`,
  es: `el la los del de=the; en=in; que_viene siguiente=next; este esta=this;
    fin final=end; principio=start; fin_de_semana=weekend;
    despues despues_de=after; antes antes_de=before; nochebuena=december 24;
    navidad=december 25; nochevieja=december 31; ano_nuevo=january 1`,
  fr: `le la les du de des au=the; ce cette=this; fin=end; debut=start;
    apres=after; avant=before; noel=december 25; reveillon=december 31`,
  it: `il la di del della lo=the; fra=in; questo questa=this; fine=end;
    inizio=start; dopo=after; prima=before; natale=december 25;
    capodanno=january 1`,
  pt: `o a de do da no na=the; daqui daqui_a=in; que_vem=next;
    este esta neste nesta=this; fim final=end; inicio=start;
    depois depois_de=after; antes antes_de=before; natal=december 25;
    ano_novo=january 1`,
  nl: `op de het van=the; komende aanstaande=next; deze dit=this;
    eind einde=end; begin=start; na=after; voor=before; kerst=december 25;
    oudjaar=december 31`,
  pl: `w we na=the; koniec=end; po=after; przed=before`,
  ru: `в во на=the`,
  ja: `の=the; 次=next; 今週=this; 末=end`,
  zh: `的=the; 下 下个=next; 上 上个=last; 这=this; 周末=weekend; 底=end`,
  ko: `다음=next; 이번=this; 말=end; 주말=weekend`,
  ar: `في=the; بعد=in; يوم=day; هذا هذه=this; نهاية=end`,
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
  // "2026-02-30" would turn into a day in March.
  return Number.isNaN(date.getTime()) || toISO(date) !== text ? null : date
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

/** Months, days and spans of time, the way the browser says them. */
const translate = /* @__PURE__ */ makeTranslator(
  said,
  (locale, add, meaning) => {
    const say = (options: Intl.DateTimeFormatOptions) =>
      new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" })
    for (const style of ["long", "short"] as const) {
      const alone = say({ month: style })
      // Some languages change the name of the month next to a day.
      const beside = say({ day: "numeric", month: style })
      months.forEach((name, index) => {
        const date = new Date(Date.UTC(2026, index, 1))
        add(alone.format(date), name)
        const parts = beside.formatToParts(date)
        add(parts.find((part) => part.type === "month")?.value ?? "", name)
      })
      const weekday = say({ weekday: style })
      weekdays.forEach((name, index) => {
        // February 1, 2026 was a Sunday.
        const own = weekday.format(new Date(Date.UTC(2026, 1, 1 + index)))
        // In Japanese, a single letter can be a part of anything.
        if (own.length < 2) return
        add(own, name)
        add(own.replace("曜日", "曜"), name)
      })
    }

    const loose = new Intl.RelativeTimeFormat(locale, { numeric: "auto" })
    for (const [count, said] of [
      [0, "in 0 day"],
      [1, "in 1 day"],
      [2, "in 2 day"],
      [-1, "1 day ago"],
      [-2, "2 day ago"],
    ] as const) {
      const own = loose.format(count, "day")
      if (!/\p{Nd}/u.test(own)) add(own, said)
    }

    // "in 3 Wochen" and "vor 3 Wochen" have the week in common. What is left says
    // if it is still to come.
    const exact = new Intl.RelativeTimeFormat(locale)
    for (const unit of ["day", "week", "month", "year"] as const) {
      for (const count of [3, 5, 2, 1]) {
        const [later, ago] = [count, -count].map((count) => {
          const parts = exact.formatToParts(count, unit)
          const at = parts.findIndex((part) => part.type === "integer")
          return at < 0
            ? undefined
            : [parts[at - 1]?.value ?? "", parts[at + 1]?.value ?? ""]
        })
        if (!later || !ago) continue
        let same = 0
        while (later[1]![same] && later[1]![same] === ago[1]![same]) same++
        add(later[1]!.slice(0, same), unit)
        add(later[0]! || later[1]!.slice(same), "in")
        add(ago[0]! || ago[1]!.slice(same), "ago")
      }
      add(loose.format(1, unit), `in 1 ${unit}`)
      add(loose.format(-1, unit), `1 ${unit} ago`)
    }
    // "próxima" is what "la próxima semana" says beside the week.
    for (const unit of ["week", "month"] as const)
      for (const [count, side] of [
        [1, "next"],
        [-1, "last"],
      ] as const)
        for (const word of loose.format(count, unit).split(/[\s'’]+/))
          if (word.length > 3 && meaning(word) !== unit) add(word, side)
  }
)

type Reading = { today: Date; dayFirst: boolean }

/** Without a year, people mean the next time that day comes around. */
function upcoming(today: Date, month: number, day: number) {
  const year = today.getUTCFullYear()
  // Leap days can be a few years away.
  for (let ahead = 0; ahead <= 8; ahead++) {
    const date = makeDate(year + ahead, month, day)
    if (date && date >= today) return date
  }
  return null
}

const fullYear = (text: string) =>
  text.length === 2 ? 2000 + Number(text) : Number(text)

const WEEKDAY = weekdays.join("|")
const MONTH = months.join("|")
const SPAN = String.raw`(\d{1,3}) (day|week|month|year)`
const match = (words: string, pattern: string) =>
  words.match(new RegExp(`^${pattern}$`))

/** A day of a week. Weeks start on Monday here. */
const placeInWeek = (date: Date, weekday: number) =>
  addDays(date, ((weekday + 6) % 7) - ((date.getUTCDay() + 6) % 7))

function move(from: Date | null, count: number, unit?: string) {
  if (!from || unit === "day") return from && addDays(from, count)
  if (unit === "week") return addDays(from, count * 7)
  return addMonths(from, unit === "month" ? count : count * 12)
}

/** "3 weeks", "friday in 2 weeks", "3 days ago", "a week after july 10". */
function readSpan(words: string, reading: Reading) {
  const { today } = reading
  // German has one word for "ago" and "before".
  const beside = match(words, `${SPAN} (after|before|ago) (.+)`)
  if (beside) {
    const [, count, unit, side, start] = beside
    const way = side === "after" ? 1 : -1
    return move(read(start!, reading), Number(count) * way, unit)
  }
  const plain = match(words, `${SPAN}( ago)?`)
  if (plain)
    return move(today, Number(plain[1]) * (plain[3] ? -1 : 1), plain[2])
  const front = match(words, `in ${SPAN} (${WEEKDAY})`)
  const [, start, count, unit] = front
    ? [words, front[3], front[1], front[2]]
    : (match(words, `(?:(.+) )?in ${SPAN}`) ?? [])
  if (!unit) return null
  const weekday = weekdays.indexOf(start ?? "")
  if (weekday >= 0 && unit === "week")
    return placeInWeek(addDays(today, Number(count) * 7), weekday)
  return move(start ? read(start, reading) : today, Number(count), unit)
}

/** "friday" is the coming one. "next friday" is in the week after this one. */
function readWeekday(words: string, { today }: Reading) {
  const found = match(words, `(?:(this|next|last) )?(${WEEKDAY}|weekend)`)
  if (!found) return null
  const [, which, name] = found
  const now = today.getUTCDay()
  if (name === "weekend" && now === 0 && !which) return today
  const weekday = name === "weekend" ? 6 : weekdays.indexOf(name!)
  if (which === "next") return placeInWeek(addDays(today, 7), weekday)
  const ahead = (weekday - now + 7) % 7
  if (which === "last") return addDays(today, ahead - 7)
  // On a Friday, "friday" is a week away, but "this friday" is today.
  return addDays(today, ahead || (which || name === "weekend" ? 0 : 7))
}

/** "end of month", "start of next year", "end of july". */
function readEdge(words: string, { today }: Reading) {
  const found = match(
    words,
    String.raw`(end|start|1(?= in)) (?:this )?(?:in (\d+) )?(month|year|${MONTH})`
  )
  if (!found) return null
  const [, side, count, unit] = found
  const year = today.getUTCFullYear()
  const now = today.getUTCMonth()
  const month = months.indexOf(unit!)
  const first =
    unit === "year"
      ? [year + Number(count ?? 0), 0]
      : unit === "month"
        ? [year, now + Number(count ?? 0)]
        : [month < now ? year + 1 : year, month]
  const date = new Date(Date.UTC(first[0]!, first[1]!, 1))
  if (side !== "end") return date
  return addDays(addMonths(date, unit === "year" ? 12 : 1), -1)
}

/** "july 10", "10 july 2027", "7/10", "2026-07-10", "the 15". */
function readDay(words: string, { today, dayFirst }: Reading) {
  // "the 15", or "friday 13", which can be some months away.
  const alone = match(words, String.raw`(?:(${WEEKDAY}) )?(the )?(\d{1,2})`)
  if (alone) {
    const [, name, the, day] = alone
    if (!name && !the) return null
    for (let ahead = 0; ahead <= 48; ahead++) {
      const month = today.getUTCMonth() + ahead
      const year = today.getUTCFullYear() + Math.floor(month / 12)
      const date = makeDate(year, month % 12, Number(day))
      if (!date || date < today) continue
      if (!name || weekdays[date.getUTCDay()] === name) return date
    }
    return null
  }

  // "friday july 10" says the same as "july 10".
  const date = words
    .replace(new RegExp(`\\b(the|${WEEKDAY})\\b`, "g"), "")
    .replace(/\s+/g, " ")
    .trim()

  const iso =
    match(date, String.raw`(\d{4})[-/. ](\d{1,2})[-/. ](\d{1,2})`) ??
    match(date, String.raw`((?:19|20)\d\d)(\d\d)(\d\d)`)
  const inOrder = iso && makeDate(+iso[1]!, +iso[2]! - 1, +iso[3]!)
  if (inOrder) return inOrder

  const slashed =
    match(date, String.raw`(\d{1,2})[-/. ](\d{1,2})(?:[-/. ](\d{4}|\d{2}))?`) ??
    match(date, String.raw`(\d\d)(\d\d)(\d{4})`)
  if (slashed) {
    let [month, day] = [Number(slashed[1]), Number(slashed[2])]
    // 25/12 can only be read one way.
    if (dayFirst ? day <= 12 : month > 12) [month, day] = [day, month]
    return slashed[3]
      ? makeDate(fullYear(slashed[3]), month - 1, day)
      : upcoming(today, month - 1, day)
  }

  const named = match(
    date,
    String.raw`(?:(\d{4}) )?(?:(\d{1,2}) )?(${MONTH})(?: (.+))?`
  )
  if (!named) return null
  const [, before, first, name, rest = ""] = named
  const [day, year = before, more] = [first, ...rest.split(" ")].filter(Boolean)
  if (
    more ||
    !/^\d{1,2}$/.test(day ?? "") ||
    (year && !/^(\d\d|\d{4})$/.test(year))
  )
    return null
  const month = months.indexOf(name!)
  return year
    ? makeDate(fullYear(year), month, Number(day))
    : upcoming(today, month, Number(day))
}

/** Reads the few English words that are left after translating. */
const read = (words: string, reading: Reading): Date | null =>
  readSpan(words, reading) ??
  readWeekday(words, reading) ??
  readEdge(words, reading) ??
  readDay(words, reading)

/**
 * Understands dates the way people write them: "tomorrow", "next friday",
 * "in 3 weeks", "july 10", "7/10". Also in the language of `locale`, and with a
 * typing mistake. Returns null when it isn't sure.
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
    /** Also reads the words of this language. */
    locale?: string
  } = {}
): Date | null {
  const plain = plainDigits(text)
    // "2026年7月10日" and "7월 10일".
    .replace(/(\d)\s*[年년]\s*(?=\d)/g, "$1-")
    .replace(/(\d)\s*[月월]\s*(\d+)\s*[日일号]?.*$/, "$1-$2")
    // "15th", "1er" and "10." say which day, and not how many.
    .replace(
      /\b(\d{1,2})(?:(?:st|nd|rd|th|er|º|\.)(?=[\s,]|$)|\s*[日일号]$)/gi,
      "the $1"
    )
  const words = translate(plain, locale)
    .replace(/\b(week|month|year) (next|last)\b/, "$2 $1")
    .replace(/\bnext (week|month|year)\b/, "in 1 $1")
    .replace(/\blast (week|month|year)\b/, "1 $1 ago")
    // Only "the 15" needs its "the". "يوم الجمعة" is "the day friday".
    .replace(/\bthe (?!\d+$)/g, "")
    .replace(/^day (?=[a-z]+day)/, "")
    // "vor 3 Tagen", "3日後" and "viernes próximo" have another order.
    .replace(/^ago (.+)$/, "$1 ago")
    .replace(/^(\d+ \w+) in$/, "in $1")
    .replace(/^(\w+) (this|next|last)$/, "$2 $1")
    .trim()
  return words ? read(words, { today, dayFirst }) : null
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
