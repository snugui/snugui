/**
 * A pattern like "00/00/0000". 0 is a digit, A is a letter, * is one of both,
 * and everything else stands still. Write \\A for a letter A that stands still.
 * A function gets what was typed so far, for patterns that depend on it.
 */
export type Mask = string | ((plain: string) => string)

type Place = {
  char: string
  /** What fits in here. A place without it is fixed. */
  takes?: RegExp
}

const kinds: Record<string, RegExp> = {
  "0": /^\d$/,
  A: /^[A-Z]$/,
  "*": /^[A-Z\d]$/,
}

const readPlaces = (mask: Mask, plain: string): Place[] =>
  [
    ...(typeof mask === "string" ? mask : mask(plain)).matchAll(/\\(.)|(.)/gu),
  ].map(([, fixed, char = ""]) =>
    fixed ? { char: fixed } : { char, takes: kinds[char] }
  )

const arabic = "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹"
/** Capital letters, and digits from an Arabic or Japanese keyboard as 0 to 9. */
const neat = (char: string) => {
  const digit = arabic.indexOf(char)
  return digit < 0 ? char.normalize("NFKC").toUpperCase() : String(digit % 10)
}
const isSign = (char: string) => !/[\p{L}\p{N}]/u.test(char)

/**
 * How the fixed places go together with what somebody wrote. Signs may be left
 * out or be others, as "ORD 12" means the same as "ORD-12".
 */
function follow(fixed: Place[], words: string[]) {
  let [at, used] = [0, 0]
  while (at < fixed.length && used < words.length) {
    const [mine, theirs] = [fixed[at]!.char, words[used]!]
    if (neat(mine) === theirs) {
      at++
      used++
    } else if (isSign(mine)) at++
    else if (isSign(theirs)) used++
    // These are words of their own, and not the ones that stand there anyway.
    else return { at: 0, used: 0 }
  }
  return { at, used }
}

/** Puts words in from one place on. What doesn't fit is left out. */
function fill(places: Place[], from: number, text: string) {
  const words = [...text].map(neat)
  let [at, plain] = [from, ""]
  while (words.length) {
    let slot = places.findIndex((one, index) => index >= at && one.takes)
    if (slot < 0) slot = places.length
    const fixed = follow(places.slice(at, slot), words)
    if (fixed.used) {
      at += fixed.at
      words.splice(0, fixed.used)
      continue
    }
    const word = words.shift()!
    if (places[slot]?.takes?.test(word)) {
      plain += word
      at = slot + 1
    } else if (isSign(word)) at += fixed.at
  }
  return { plain, at }
}

/** The fixed characters come along as soon as something is behind them. */
function join(places: Place[], plain: string) {
  const words = [...plain]
  let text = ""
  let waiting = ""
  for (const { char, takes } of places) {
    if (!takes) waiting += char
    else if (words.length) {
      text += waiting + words.shift()
      waiting = ""
    } else return text
  }
  // A full one has its end too, like the % in "50%". More than fits is a
  // mistake people have to see, so it stays.
  return plain && text + waiting + words.join("")
}

const sizeOf = (places: Place[]) => places.filter((one) => one.takes).length

/**
 * Only what people fill in, from a text with or without the fixed characters.
 * "ORD-204518" is "204518" for the mask "ORD-000000".
 */
export function readMask(mask: Mask, text: string) {
  const words = [...text].map(neat)
  const known = words.filter((char) => !isSign(char)).join("")
  const places = readPlaces(mask, known)
  const slots = places.flatMap((one) => one.takes ?? [])
  // It is plain already, even when it starts like the fixed characters do.
  if (words.every((char, index) => slots[index]?.test(char)))
    return words.join("")
  return fill(places, 0, text).plain
}

/** The same with the fixed characters, for a table or a letter. */
export const formatMask = (mask: Mask, text: string) =>
  showMask(mask, readMask(mask, text))

/** Like formatMask, for what is plain already. It keeps typos as they are. */
export const showMask = (mask: Mask, plain: string) =>
  join(readPlaces(mask, plain), plain)

/** What a field shows while nothing is in it, like "ORD-000000". */
export const hintOf = (mask: Mask, plain: string, hint = "") =>
  readPlaces(mask, plain)
    .map(({ char, takes }, index) =>
      takes ? (hint[index] ?? (char === "*" ? "X" : char)) : char
    )
    .join("")

/** How many are missing. Below zero when there are too many. */
export function checkMask(mask: Mask, plain: string) {
  const slots = readPlaces(mask, plain).flatMap((one) => one.takes ?? [])
  const fits = [...plain].every((char, index) => slots[index]?.test(char))
  const missing = slots.length - plain.length
  return {
    missing,
    /** Every character is in a place that takes it. */
    fits: fits || missing < 0,
    onlyDigits: slots.every((one) => one === kinds["0"]),
  }
}

/** What is in the field, what it means, and where the cursor is. */
export type Masked = { text: string; plain: string; cursor: number }

/**
 * Reads one change, whatever made it: a key, a paste, a phone that guesses
 * words, or a browser that fills it in. It looks at what is in front of the
 * cursor, as everything behind it wasn't touched.
 */
export function editMask(
  mask: Mask,
  old: Pick<Masked, "text" | "plain">,
  now: string,
  cursor: number,
  /** The key that was pressed. Only matters when it hit a fixed character. */
  forward = false
): Masked {
  const behind = now.slice(cursor)
  const whole = !old.text.endsWith(behind)
  const head = whole ? now : now.slice(0, cursor)
  const end = old.text.length - (whole ? 0 : behind.length)
  let start = 0
  while (start < Math.min(end, head.length) && old.text[start] === head[start])
    start++

  const before = readPlaces(mask, old.plain)
  const isFixed = (index: number) => before[index]?.takes === undefined
  /** How many of what people filled in are in front of a spot. */
  const count = (spot: number) =>
    Math.min(
      old.plain.length,
      sizeOf(before.slice(0, spot)) + Math.max(0, spot - before.length)
    )
  let front = old.plain.slice(0, count(start))
  let rest = old.plain.slice(count(end))

  // Fixed characters somebody started to write belong to what comes now.
  let from = Math.min(start, before.length)
  while (from > 0 && isFixed(from - 1)) from--
  const words = old.text.slice(from, start) + head.slice(start)
  const known = [...words].map(neat).filter((char) => !isSign(char))
  const places = readPlaces(mask, front + known.join("") + rest)
  const added = fill(places, from, words)
  // When everything is full, typing writes over what comes next. A mask that
  // just got shorter doesn't count, or a new country would eat the number.
  const size = Math.max(sizeOf(places), sizeOf(before))
  const over = front.length + added.plain.length + rest.length - size
  rest = rest.slice(Math.min(added.plain.length, Math.max(0, over)))
  front += added.plain

  const finish = (at: number): Masked => {
    const plain = front + rest
    const final = readPlaces(mask, plain)
    let text = join(final, plain)
    // A dash somebody wrote stays, also with nothing behind it yet.
    if (!rest && at > text.length)
      text += final
        .slice(text.length, at)
        .map((one) => one.char)
        .join("")
    if (!rest) return { text, plain, cursor: text.length }
    const spot = join(final, front).length
    return { text, plain, cursor: Math.max(spot, at) }
  }
  const done = finish(added.at)
  const erased = head.length === start && start < end
  if (!erased || done.text !== old.text) return done
  // Only a fixed character was erased, and it is back. So take the one next to
  // it, the way it would go without a mask.
  if (forward) rest = rest.slice(1)
  else front = front.slice(0, -1)
  return finish(0)
}
