"use client"

import { MonthRangePicker } from "@/components/snug/month-picker"

const today = new Date()

/** Like "2026-03". Zero is this month, 2 is the one two months ago. */
const monthsAgo = (count: number) => {
  const date = new Date(today.getFullYear(), today.getMonth() - count, 1)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
}

export default function Example() {
  const now = monthsAgo(0)
  return (
    <MonthRangePicker
      className="w-full max-w-sm"
      label="Months in the report"
      max={now}
      presets={[
        { label: "3 months", from: monthsAgo(2), to: now },
        { label: "6 months", from: monthsAgo(5), to: now },
        { label: "12 months", from: monthsAgo(11), to: now },
        { label: "This year", from: `${now.slice(0, 4)}-01`, to: now },
      ]}
    />
  )
}
