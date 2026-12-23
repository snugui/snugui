export type ValueFormat = "number" | "currency" | "percent"

export function formatValue(
  value: number,
  format: ValueFormat = "number",
  currency = "USD",
  locale = "en-US"
) {
  if (format === "percent") {
    return (value / 100).toLocaleString(locale, {
      style: "percent",
      maximumFractionDigits: 1,
    })
  }
  const size = Math.abs(value)
  // From ten million up, "$1.28B" reads faster and always fits.
  const large = size >= 10_000_000
  // "$19.99" and "4.6 stars" need their decimals. "$1,284" doesn't.
  const exact = size < 100 && !Number.isInteger(value)
  // A currency knows its own: two for dollars, none for yen.
  const digits = format === "currency" ? undefined : 2
  return value.toLocaleString(locale, {
    maximumFractionDigits: large ? 2 : exact ? digits : 0,
    ...(large && { notation: "compact" }),
    ...(format === "currency" && { style: "currency", currency }),
  })
}

/** Short labels for a scale, like 4K or $1.25K, with the digits its steps need. */
export function formatTicks(
  ticks: number[],
  format: ValueFormat = "number",
  currency = "USD",
  locale = "en-US"
) {
  const step = (ticks[1] ?? 1) - (ticks[0] ?? 0)
  const most = Math.max(...ticks.map(Math.abs), step)
  return ticks.map((tick) =>
    (format === "percent" ? tick / 100 : tick).toLocaleString(locale, {
      maximumSignificantDigits: Math.ceil(Math.log10(most / step)) + 2,
      ...(format === "percent"
        ? { style: "percent" }
        : { notation: "compact" }),
      ...(format === "currency" && { style: "currency", currency }),
    })
  )
}

/**
 * How steep a smooth line is at each value. It starts as a natural cubic
 * spline, so the bend changes gradually and there are no flat spots or corners.
 * Next to a sudden jump that would swing past the numbers and show values that
 * never were, so there it is held back.
 */
function findSlopes(values: number[]) {
  const last = values.length - 1
  const bend = values.map(() => 0)
  const upper = values.map(() => 0)
  const step = (i: number) => values[i + 1]! - values[i]!
  for (let i = 1; i < last; i++) {
    const divisor = 4 - upper[i - 1]!
    upper[i] = 1 / divisor
    bend[i] = (6 * (step(i) - step(i - 1)) - bend[i - 1]!) / divisor
  }
  for (let i = last - 1; i > 0; i--) bend[i]! -= upper[i]! * bend[i + 1]!

  return values.map((_, i) => {
    if (last < 1) return 0
    const slope =
      i < last
        ? step(i) - (2 * bend[i]! + bend[i + 1]!) / 6
        : step(i - 1) + bend[i - 1]! / 6
    const before = step(Math.max(0, i - 1))
    const after = step(Math.min(last - 1, i))
    const near = Math.min(Math.abs(before), Math.abs(after))
    const far = Math.max(Math.abs(before), Math.abs(after))
    // Between two equal values it is flat. Otherwise it may lean a little, so
    // small steps next to large ones don't look like a corner.
    const lean = near && far * 0.35
    // At a top or a bottom it can go either way, on a slope it can't turn back.
    const turns = before * after < 0
    const most = Math.max(lean, near * (turns ? 0.5 : 3))
    const way = Math.sign(after)
    return way * Math.min(most, Math.max(turns ? -most : 0, way * slope))
  })
}

/** Reads the smooth line at any place. 0 is the first value, 1 the second. */
export function smoothCurve(values: number[]) {
  const last = values.length - 1
  const slopes = findSlopes(values)
  return (position: number) => {
    if (last < 1) return values[0] ?? 0
    const i = Math.min(last - 1, Math.max(0, Math.floor(position)))
    const t = position - i
    const rest = 1 - t
    return (
      rest ** 2 * (1 + 2 * t) * values[i]! +
      t ** 2 * (3 - 2 * t) * values[i + 1]! +
      rest ** 2 * t * slopes[i]! -
      t ** 2 * rest * slopes[i + 1]!
    )
  }
}

/** The same line as a path. It goes through every value, however many. */
export function smoothPath(
  values: number[],
  toX: (index: number) => number,
  toY: (value: number) => number
) {
  const slopes = findSlopes(values)
  const at = (index: number, value: number) =>
    `${toX(index).toFixed(2)} ${toY(value).toFixed(2)}`
  return values
    .map((value, i) =>
      i === 0
        ? `M${at(0, value)}`
        : `C${at(i - 2 / 3, values[i - 1]! + slopes[i - 1]! / 3)} ${at(i - 1 / 3, value - slopes[i]! / 3)} ${at(i, value)}`
    )
    .join("")
}

/** Reads the smooth curve at evenly spaced places, from start to end. */
export function sampleCurve(values: number[], count: number) {
  const curve = smoothCurve(values)
  const last = Math.max(0, values.length - 1)
  return Array.from({ length: count }, (_, i) =>
    curve((i / (count - 1)) * last)
  )
}

export function drawPath(points: [x: number, y: number][]) {
  return `M${points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}`
}

/** Even, round steps that cover the lowest to the highest value. */
export function roundTicks(lowest: number, highest: number) {
  // Flat data has no range of its own, so give it some room on both sides.
  if (lowest === highest) {
    const room = Math.abs(highest) * 0.15
    if (room === 0) return [0, 1, 2, 3]
    lowest -= room
    highest += room
  }
  const rough = (highest - lowest) / 3
  const power = 10 ** Math.floor(Math.log10(rough))
  const step =
    ([1, 2, 2.5, 4, 5, 10].find((size) => size * power >= rough) ?? 10) * power
  const start = Math.floor(lowest / step + 1e-9) * step
  const count = Math.ceil((highest - start) / step - 1e-9)
  return Array.from({ length: count + 1 }, (_, i) =>
    Number((start + i * step).toPrecision(12))
  )
}
