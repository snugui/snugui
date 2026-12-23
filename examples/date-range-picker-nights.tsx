"use client"

import { DateRangePicker } from "@/components/snug/date-range-picker"

export default function Example() {
  return (
    <DateRangePicker
      className="w-full max-w-sm"
      label="Your stay"
      unit="night"
      defaultValue={{ from: "2026-07-03", to: "2026-07-07" }}
    />
  )
}
