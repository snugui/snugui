/**
 * How the date and time fields read plain words. Every language is first said
 * in a few English words, so "Freitag" and "fri" are both "friday", and only
 * those have to be read.
 */
type Meanings = Map<string, string>

/** One to twelve, in the languages people write to us in most. */
const counting: Record<string, string> = {
  en: "one|a|an two three four five six seven eight nine ten eleven twelve",
  de: "ein|eine|einem|einer|eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf",
  es: "un|una|uno dos tres cuatro cinco seis siete ocho nueve diez once doce",
  fr: "un|une deux trois quatre cinq six sept huit neuf dix onze douze",
  it: "un|una|uno due tre quattro cinque sei sette otto nove dieci undici dodici",
  pt: "um|uma dois|duas tres quatro cinco seis sete oito nove dez onze doze",
  nl: "een twee drie vier vijf zes zeven acht negen tien elf twaalf",
}

/** The digits of any language as 0 to 9: "١٠" is "10". */
export const plainDigits = (text: string) =>
  text.replace(/\p{Nd}/gu, (digit) => {
    // Every language has its ten digits in a row.
    const isDigit = (code: number) => /\p{Nd}/u.test(String.fromCodePoint(code))
    const code = digit.codePointAt(0)!
    let zero = code
    while (isDigit(zero - 1) && code - zero < 9) zero--
    return String(code - zero)
  })

/** Small letters without accents, as people leave them out: "Août" is "aout". */
const simplify = (text: string, locale: string) =>
  plainDigits(text)
    .toLocaleLowerCase(locale)
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u064b-\u0652'’]/g, "")
    .normalize("NFC")
    // "10jul" and "10-jul" are "10 jul".
    .replace(/(\p{L})[-.](?=[\p{L}\d]|\s|$)/gu, "$1 ")
    .replace(/(\d)[-.]?(?=\p{L})/gu, "$1 ")
    .replace(/(\p{L})(?=\d)/gu, "$1 ")
    .replace(/[,،、()\s]+/g, " ")
    .trim()

/** How many letters are wrong, missing, too many or the wrong way around. */
function countMistakes(one: string, two: string) {
  let before: number[] = []
  let last = Array.from({ length: two.length + 1 }, (_, index) => index)
  for (let i = 1; i <= one.length; i++) {
    const row = [i]
    for (let j = 1; j <= two.length; j++) {
      const same = one[i - 1] === two[j - 1]
      row[j] = Math.min(
        last[j]! + 1,
        row[j - 1]! + 1,
        last[j - 1]! + (same ? 0 : 1),
        one[i - 1] === two[j - 2] && one[i - 2] === two[j - 1]
          ? before[j - 2]! + 1
          : Infinity
      )
    }
    before = last
    last = row
  }
  return last[two.length]!
}

/** The only meaning in a list, or nothing when there are two. */
const only = (found: string[]) =>
  new Set(found).size === 1 ? found[0] : undefined

/**
 * The meaning of one word, also when it isn't finished ("wedn") or has a
 * mistake in it ("wendsday"). Nothing when it could be two things.
 */
function look(word: string, meanings: Meanings) {
  const exact = meanings.get(word)
  if (exact) return exact
  const all = [...meanings]
  // Three letters are enough for a day or a month. "Tom" is not tomorrow.
  const started = all.filter(
    ([own, meaning]) =>
      word.length >= (/^[a-z]+$/.test(meaning) ? 3 : 5) && own.startsWith(word)
  )
  if (started.length) return only(started.map(([, meaning]) => meaning))
  if (word.length < 4) return
  // Hardly anybody gets the first letter wrong.
  const near = all
    .filter(([own]) => own.length > 3 && own[0] === word[0])
    .map(([own, meaning]) => [countMistakes(word, own), meaning] as const)
  const least = Math.min(...near.map(([count]) => count))
  if (least > (word.length < 7 ? 1 : 2)) return
  return only(
    near.filter(([count]) => count === least).map(([, meaning]) => meaning)
  )
}

/** Says a text again with the words the readers know. */
function translate(text: string, meanings: Meanings, locale: string) {
  let words = ` ${simplify(text, locale)} `
  // Japanese, Chinese and Korean words stand right next to each other.
  const solid = (own: string) =>
    /^(ja|zh|ko)\b/i.test(locale) && !/[a-z]/.test(own)
  // More than one word first, and the longest of them, or "day after tomorrow"
  // would be tomorrow.
  const phrases = [...meanings]
    .filter(([own]) => own.includes(" ") || solid(own))
    .sort(([one], [two]) => two.length - one.length)
  for (const [own, meaning] of phrases)
    words = words.replaceAll(
      solid(own) ? own : ` ${own} `,
      ` <${meaning.replaceAll(" ", "_")}> `
    )
  return words
    .trim()
    .split(/\s+/)
    .map((word) =>
      word.startsWith("<")
        ? word.slice(1, -1).replaceAll("_", " ")
        : (look(word, meanings) ?? word)
    )
    .join(" ")
}

/**
 * Makes a translator from what people say, as "their_words others=our words;",
 * and from what `learn` finds out from the browser. A language is learned once,
 * when it is needed, and English is always understood.
 */
export function makeTranslator(
  said: Record<string, string>,
  learn: (
    locale: string,
    add: (word: string, meaning: string) => void,
    meaning: (word: string) => string
  ) => void
) {
  const known = new Map<string, Meanings>()
  const meaningsOf = (locale: string): Meanings => {
    const found = known.get(locale)
    if (found) return found
    const meanings: Meanings = new Map()
    // The first meaning of a word stays. "7月" is July by its number already.
    const add = (word: string, meaning: string) => {
      const own = simplify(word, locale)
      if (/^\D/.test(own) && !meanings.has(own)) meanings.set(own, meaning)
    }
    const language = locale.slice(0, 2)
    for (const one of (said[language] ?? "").split(";")) {
      const [words = "", meaning = ""] = one.trim().split("=")
      for (const word of words.split(" "))
        add(word.replaceAll("_", " "), meaning)
    }
    learn(locale, add, (word) => translate(word, meanings, locale))
    counting[language]
      ?.split(" ")
      .forEach((words, index) =>
        words.split("|").forEach((word) => add(word, String(index + 1)))
      )
    if (language !== "en")
      for (const [own, meaning] of meaningsOf("en-US")) add(own, meaning)
    known.set(locale, meanings)
    return meanings
  }
  return (text: string, locale: string) =>
    translate(text, meaningsOf(locale), locale)
}
