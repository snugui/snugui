export type Hsv = { h: number; s: number; v: number }

export function parseHex(text: string) {
  const found = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text.trim())
  if (!found) return null
  const full =
    found[1]!.length === 3
      ? [...found[1]!].map((one) => one + one).join("")
      : found[1]
  return `#${full!.toLowerCase()}`
}

const channels = (hex: string) =>
  [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255)

export function hexToHsv(hex: string): Hsv {
  const [r, g, b] = channels(hex)
  const v = Math.max(r!, g!, b!)
  const c = v - Math.min(r!, g!, b!)
  const h =
    c === 0
      ? 0
      : v === r
        ? ((g! - b!) / c + 6) % 6
        : v === g
          ? (b! - r!) / c + 2
          : (r! - g!) / c + 4
  return { h: h * 60, s: v ? c / v : 0, v }
}

export function hsvToHex({ h, s, v }: Hsv) {
  const part = (n: number) => {
    const k = (n + h / 60) % 6
    return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255)
      .toString(16)
      .padStart(2, "0")
  }
  return `#${part(5)}${part(3)}${part(1)}`
}

/** How far apart two colors are, from 1 to 21. Text needs at least 4.5. */
export function contrast(one: string, two: string) {
  const light = (hex: string) => {
    const [r, g, b] = channels(hex).map((c) =>
      c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    )
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
  }
  const [a, b] = [light(one), light(two)]
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}
