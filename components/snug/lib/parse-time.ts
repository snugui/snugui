const words: Record<string, number> = { noon: 720, midnight: 0 }

/** Reads "2pm", "14.30", "half past 2" or "noon". Null when it isn't a time. */
export function parseTime(text: string): number | null {
  const said = text.trim().toLowerCase().replace(/\s+/g, " ")
  if (said in words) return words[said]!
  const past = /^(half|quarter) (past|to) (\d{1,2}) ?(am|pm)?$/.exec(said)
  if (past) {
    const hour = parseTime(`${past[3]}${past[4] ?? ""}`)
    if (hour === null) return null
    const by = past[1] === "half" ? 30 : 15
    return (hour + (past[2] === "past" ? by : -by) + 1440) % 1440
  }
  const parts =
    /^(\d{1,2})(?:[:. h]?(\d{2}))? ?(a|p|am|pm|a\.m\.|p\.m\.)?$/.exec(said)
  if (!parts) return null
  let hour = Number(parts[1])
  const minute = Number(parts[2] ?? 0)
  const half = parts[3]?.[0]
  if (minute > 59 || hour > (half ? 12 : 24)) return null
  if (half) hour = (hour % 12) + (half === "p" ? 12 : 0)
  // "3" is far more often the afternoon, while "03:00" was written on purpose.
  else if (hour > 0 && hour < 7 && !parts[1]!.startsWith("0")) hour += 12
  if (hour === 24 && minute) return null
  return (hour % 24) * 60 + minute
}

/** 870 is "14:30". */
export const toClock = (total: number) =>
  `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`
