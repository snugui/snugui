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
  // From ten million up, "$1.28B" reads faster and always fits.
  const large = Math.abs(value) >= 10_000_000
  return value.toLocaleString(locale, {
    maximumFractionDigits: large ? 2 : 0,
    ...(large && { notation: "compact" }),
    ...(format === "currency" && { style: "currency", currency }),
  })
}

/** Short labels for a scale: 4K, $1.2K, 40%. */
export function formatTick(
  value: number,
  format: ValueFormat = "number",
  currency = "USD",
  locale = "en-US"
) {
  if (format === "percent") return formatValue(value, format, currency, locale)
  return value.toLocaleString(locale, {
    notation: "compact",
    maximumFractionDigits: 1,
    ...(format === "currency" && { style: "currency", currency }),
  })
}

/**
 * A natural cubic spline: it passes through every value, and its bend changes
 * gradually the whole way, so there are no flat spots or corners at the points.
 */
export function smoothCurve(values: number[]) {
  const last = values.length - 1
  const bend = values.map(() => 0)
  const upper = values.map(() => 0)
  for (let i = 1; i < last; i++) {
    const divisor = 4 - upper[i - 1]!
    upper[i] = 1 / divisor
    const pull = 6 * (values[i + 1]! - 2 * values[i]! + values[i - 1]!)
    bend[i] = (pull - bend[i - 1]!) / divisor
  }
  for (let i = last - 1; i > 0; i--) bend[i]! -= upper[i]! * bend[i + 1]!

  return (position: number) => {
    if (last < 1) return values[0] ?? 0
    const i = Math.min(last - 1, Math.max(0, Math.floor(position)))
    const b = position - i
    const a = 1 - b
    return (
      a * values[i]! +
      b * values[i + 1]! +
      ((a ** 3 - a) * bend[i]! + (b ** 3 - b) * bend[i + 1]!) / 6
    )
  }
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
