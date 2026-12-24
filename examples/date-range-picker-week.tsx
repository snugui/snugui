"use client"

import { DateRangePicker } from "@/components/snug/date-range-picker"

export default function Example() {
  return (
    <DateRangePicker
      className="w-full max-w-sm"
      label="Hours for"
      unit="week"
      defaultValue={{ from: "2026-06-28", to: "2026-07-04" }}
      presets={[
        { label: "This week", from: 0, to: 0 },
        { label: "Last week", from: -1, to: -1 },
        { label: "Last 4 weeks", from: -4, to: -1 },
      ]}
    />
  )
}
