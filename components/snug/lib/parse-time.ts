import { makeTranslator } from "@/components/snug/lib/plain-words"

/** What people say that the browser doesn't know, as "their words=our words". */
const said: Record<string, string> = {
  en: `past after=past; to til till before=to; half=half;
    quarter a_quarter=quarter; and=and; noon midday=noon;
    midnight midnite=midnight; am a morning this_morning=am;
    pm p afternoon this_afternoon=pm; evening this_evening=night;
    night at_night tonight=night; the at around about oclock o_clock=the;
    h hours sharp in on=the; fifteen=15; twenty=20; thirty=30; forty=40; fifty=50`,
  de: `nach=past; vor=to; halb=half to; viertel=quarter; mittag mittags=noon;
    mitternacht=midnight; um gegen uhr=the; fruh morgens=am;
    funfzehn=15; zwanzig=20; dreissig=30`,
  es: `y=and; menos=less; para=to; media=half; cuarto=quarter; mediodia=noon;
    medianoche=midnight; a la las hora horas en punto=the; manana=am;
    tarde=pm; noche=night; quince=15; veinte=20; treinta=30`,
  fr: `et=and; moins=less; demi demie=half; quart le_quart=quarter; midi=noon;
    minuit=midnight; a h heure heures vers=the; matin=am; soir=night;
    quinze=15; vingt=20; trente=30`,
  it: `e=and; meno=less; mezza mezzo=half; quarto un_quarto=quarter;
    mezzogiorno=noon; mezzanotte=midnight; alle le ore=the; mattina=am;
    pomeriggio=pm; sera=night; quindici=15; venti=20; trenta=30`,
  pt: `e=and; menos=less; para=to; meia=half; quarto um_quarto=quarter;
    meio_dia=noon; meia_noite=midnight; a as hora horas=the; manha=am;
    tarde=pm; noite=night; quinze=15; vinte=20; trinta=30`,
  nl: `over=past; voor=to; half=half to; kwart=quarter; middag=noon;
    middernacht=midnight; om uur=the; ochtends=am; middags=pm;
    avonds=night;
    vijftien=15; twintig=20; dertig=30`,
  pl: `poludnie=noon; polnoc=midnight; o godzina=the; rano=am`,
  ja: `時=the; 分=the; 半=half; 正午=noon; 朝=am; 夕方=pm; 夜=night`,
  zh: `点 點 时=the; 分=the; 半=half; 中午=noon; 午夜=midnight; 早上=am; 晚上=night`,
  ko: `시=the; 분=the; 반=half; 정오=noon; 자정=midnight; 아침=am; 저녁 밤=night`,
  ar: `الساعة=the; و=and; إلا=less; نصف النصف=half; ربع الربع=quarter`,
}

/** Morning and afternoon, the way the browser says them: "午後", "nachmittags". */
const translate = /* @__PURE__ */ makeTranslator(said, (locale, add) => {
  for (const dayPeriod of [undefined, "long"] as const) {
    const format = new Intl.DateTimeFormat(locale, {
      hour: "numeric",
      hour12: true,
      dayPeriod,
      timeZone: "UTC",
    })
    for (const hour of dayPeriod ? [9, 15, 21, 2, 19, 7, 11] : [9, 15]) {
      const said = format
        .formatToParts(new Date(Date.UTC(2026, 0, 1, hour)))
        .find((part) => part.type === "dayPeriod")
      const night = dayPeriod && (hour < 6 || hour > 19)
      if (said) add(said.value, night ? "night" : hour < 12 ? "am" : "pm")
    }
  }
})

const lengths: Record<string, number> = { half: 30, quarter: 15 }
const minutesOf = (word: string) => lengths[word] ?? Number(word)

/** "2:30" and what was said beside it, in minutes since midnight. */
function readClock(hours: string, minute: number, period?: string) {
  let hour = Number(hours)
  if (minute > 59 || hour > 24 || (hour === 24 && minute)) return null
  if (hour > 12) return period === "am" ? null : (hour % 24) * 60 + minute
  const late =
    period === "pm" || (period === "night" && hour > 5 && hour !== 12)
  if (period) hour = (hour % 12) + (late ? 12 : 0)
  // "3" is far more often the afternoon, while "03:00" was written on purpose.
  else if (hour > 0 && hour < 7 && !hours.startsWith("0")) hour += 12
  return hour * 60 + minute
}

/** Reads the few English words that are left after translating. */
function read(words: string, period?: string): number | null {
  if (/^(12 )?noon$/.test(words)) return 720
  if (/^(12 )?midnight$/.test(words)) return 0

  // "5 to half past 2" is read from the back.
  const before = /^(\d{1,2}|half|quarter) (past|to) (.+)$/.exec(words)
  const after = /^(.+) (and|less) (\d{1,2}|half|quarter)$/.exec(words)
  const [, by, way, from] =
    before ?? (after ? [words, after[3], after[2], after[1]] : [])
  if (by) {
    const start = read(from!, period)
    const minutes = minutesOf(by)
    if (start === null || minutes > 59) return null
    const later = way === "past" || way === "and"
    return (start + (later ? minutes : -minutes) + 1440) % 1440
  }

  // "half 3" is half past in English, and "3時半" the same in Japanese.
  const half = /^(?:half (\d{1,2})|(\d{1,2}) half)$/.exec(words)
  if (half) return readClock((half[1] ?? half[2])!, 30, period)
  const clock = /^(\d{1,2})(?:[:. ]?(\d{2}))?$/.exec(words)
  return clock && readClock(clock[1]!, Number(clock[2] ?? 0), period)
}

/**
 * Reads "2pm", "14.30", "half past two" or "noon", also in the language of
 * `locale` and with a typing mistake. Null when it isn't a time.
 */
export function parseTime(text: string, locale = "en-US"): number | null {
  const words = translate(text.replace(/([ap])\.\s?m\.?/gi, "$1m"), locale)
    .replace(/\bthe\b/g, "")
    // "forty five"
    .replace(/\b([2-5])0 ([1-9])\b/, "$1$2")
  const period = /\b(am|pm|night)\b/.exec(words)?.[0]
  return read(
    words
      .replace(/\b(am|pm|night)\b/, "")
      .replace(/\s+/g, " ")
      .trim(),
    period
  )
}

/** 870 is "14:30". */
export const toClock = (total: number) =>
  `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`
