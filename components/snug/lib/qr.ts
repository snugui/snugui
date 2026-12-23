/**
 * Makes a QR code, up to 213 bytes, with room for about 15% damage. Written
 * after the public standard, ISO 18004.
 */

// For each size: bytes of repair in a block, then the blocks and their bytes.
const sizes: { repair: number; blocks: number[]; marks: number[] }[] = [
  { repair: 10, blocks: [16], marks: [] },
  { repair: 16, blocks: [28], marks: [6, 18] },
  { repair: 26, blocks: [44], marks: [6, 22] },
  { repair: 18, blocks: [32, 32], marks: [6, 26] },
  { repair: 24, blocks: [43, 43], marks: [6, 30] },
  { repair: 16, blocks: [27, 27, 27, 27], marks: [6, 34] },
  { repair: 18, blocks: [31, 31, 31, 31], marks: [6, 22, 38] },
  { repair: 22, blocks: [38, 38, 39, 39], marks: [6, 24, 42] },
  { repair: 22, blocks: [36, 36, 36, 37, 37], marks: [6, 26, 46] },
  { repair: 26, blocks: [43, 43, 43, 43, 44], marks: [6, 28, 50] },
]

/** Multiplies two numbers in the field that the repair bytes live in. */
function times(a: number, b: number) {
  let out = 0
  for (let i = 7; i >= 0; i--) {
    out = (out << 1) ^ ((out >> 7) * 0x11d)
    if ((b >> i) & 1) out ^= a
  }
  return out
}

function repairFor(data: number[], count: number) {
  const divisor = new Array<number>(count).fill(0)
  divisor[count - 1] = 1
  let root = 1
  for (let i = 0; i < count; i++) {
    for (let j = 0; j < count; j++) {
      divisor[j] = times(divisor[j]!, root)
      if (j + 1 < count) divisor[j]! ^= divisor[j + 1]!
    }
    root = times(root, 2)
  }
  const rest = new Array<number>(count).fill(0)
  for (const byte of data) {
    const factor = byte ^ rest.shift()!
    rest.push(0)
    divisor.forEach((one, i) => (rest[i]! ^= times(one, factor)))
  }
  return rest
}

/** Adds the check bits that let a phone read a damaged number. */
function check(value: number, bits: number, divisor: number) {
  let rest = value
  for (let i = 0; i < bits; i++)
    rest = (rest << 1) ^ ((rest >> (bits - 1)) * divisor)
  return (value << bits) | rest
}

const masks: ((x: number, y: number) => boolean)[] = [
  (x, y) => (x + y) % 2 === 0,
  (_, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
]

/** How hard it is to read. Lower is better. */
function trouble(dots: boolean[][]) {
  const size = dots.length
  let sum = 0
  let dark = 0
  const lines = [...dots, ...dots.map((_, x) => dots.map((row) => row[x]))]
  for (const line of lines) {
    let run = 0
    line.forEach((on, i) => {
      run = i && on === line[i - 1] ? run + 1 : 1
      if (run === 5) sum += 3
      else if (run > 5) sum += 1
    })
    const text = line.map(Number).join("")
    for (let i = 0; i + 11 <= size; i++)
      if (/^(10111010000|00001011101)$/.test(text.slice(i, i + 11))) sum += 40
  }
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      if (dots[y]![x]) dark++
      if (
        x + 1 < size &&
        y + 1 < size &&
        dots[y]![x] === dots[y]![x + 1] &&
        dots[y]![x] === dots[y + 1]![x] &&
        dots[y]![x] === dots[y + 1]![x + 1]
      )
        sum += 3
    }
  return sum + Math.floor(Math.abs((dark / size / size) * 20 - 10)) * 10
}

/** True is dark. Nothing comes back when the text is too long. */
export function makeQr(text: string): boolean[][] | undefined {
  const bytes = [...new TextEncoder().encode(text)]
  const index = sizes.findIndex(({ blocks }, i) => {
    const room = blocks.reduce((sum, one) => sum + one, 0)
    return bytes.length <= room - (i < 9 ? 2 : 3)
  })
  if (index < 0) return
  const version = index + 1
  const { repair, blocks, marks } = sizes[index]!
  const room = blocks.reduce((sum, one) => sum + one, 0)

  const bits: number[] = []
  const put = (value: number, count: number) => {
    for (let i = count - 1; i >= 0; i--) bits.push((value >> i) & 1)
  }
  put(4, 4)
  put(bytes.length, version < 10 ? 8 : 16)
  for (const byte of bytes) put(byte, 8)
  put(0, Math.min(4, room * 8 - bits.length))
  while (bits.length % 8) bits.push(0)
  const data: number[] = []
  for (let i = 0; i < bits.length; i += 8)
    data.push(parseInt(bits.slice(i, i + 8).join(""), 2))
  for (let pad = 0xec; data.length < room; pad ^= 0xec ^ 0x11) data.push(pad)

  // The blocks take turns, so a stain never hits all of one.
  let from = 0
  const parts = blocks.map((count) => data.slice(from, (from += count)))
  const fixes = parts.map((part) => repairFor(part, repair))
  const all: number[] = []
  for (let i = 0; i < Math.max(...blocks); i++)
    for (const part of parts) if (i < part.length) all.push(part[i]!)
  for (let i = 0; i < repair; i++) for (const fix of fixes) all.push(fix[i]!)

  const size = version * 4 + 17
  const dots = Array.from({ length: size }, () =>
    new Array<boolean>(size).fill(false)
  )
  const fixed = dots.map((row) => [...row])
  const set = (x: number, y: number, on: boolean) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return
    dots[y]![x] = on
    fixed[y]![x] = true
  }
  for (let i = 0; i < size; i++) {
    set(6, i, i % 2 === 0)
    set(i, 6, i % 2 === 0)
  }
  for (const [x, y] of [
    [3, 3],
    [size - 4, 3],
    [3, size - 4],
  ])
    for (let dy = -4; dy <= 4; dy++)
      for (let dx = -4; dx <= 4; dx++) {
        const far = Math.max(Math.abs(dx), Math.abs(dy))
        set(x! + dx, y! + dy, far !== 2 && far !== 4)
      }
  const last = marks[marks.length - 1]
  for (const x of marks)
    for (const y of marks) {
      if (
        (x === 6 && y === 6) ||
        (x === 6 && y === last) ||
        (x === last && y === 6)
      )
        continue
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++)
          set(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1)
    }
  if (version >= 7) {
    const info = check(version, 12, 0x1f25)
    for (let i = 0; i < 18; i++) {
      const on = ((info >> i) & 1) === 1
      const far = size - 11 + (i % 3)
      const near = Math.floor(i / 3)
      set(far, near, on)
      set(near, far, on)
    }
  }
  const format = (mask: number) => {
    const info = check(mask, 10, 0x537) ^ 0x5412
    const on = (i: number) => ((info >> i) & 1) === 1
    for (let i = 0; i <= 5; i++) set(8, i, on(i))
    set(8, 7, on(6))
    set(8, 8, on(7))
    set(7, 8, on(8))
    for (let i = 9; i < 15; i++) set(14 - i, 8, on(i))
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, on(i))
    for (let i = 8; i < 15; i++) set(8, size - 15 + i, on(i))
    set(8, size - 8, true)
  }
  format(0)

  // Up and down in pairs, from the bottom right.
  let at = 0
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5
    for (let step = 0; step < size; step++)
      for (let j = 0; j < 2; j++) {
        const x = right - j
        const y = ((right + 1) & 2) === 0 ? size - 1 - step : step
        if (fixed[y]![x] || at >= all.length * 8) continue
        dots[y]![x] = ((all[at >> 3]! >> (7 - (at & 7))) & 1) === 1
        at++
      }
  }

  const free = fixed.map((row) => row.map((one) => !one))
  const flip = (mask: number) => {
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++)
        if (free[y]![x] && masks[mask]!(x, y)) dots[y]![x] = !dots[y]![x]
  }
  let best = 0
  let least = Infinity
  for (let mask = 0; mask < 8; mask++) {
    flip(mask)
    format(mask)
    const now = trouble(dots)
    if (now < least) [best, least] = [mask, now]
    flip(mask)
  }
  flip(best)
  format(best)
  return dots
}
