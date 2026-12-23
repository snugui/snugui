"use client"

import { DateRangePicker } from "@/components/snug/date-range-picker"

export default function Example() {
  return (
    <DateRangePicker
      className="w-full max-w-sm"
      label="Show data from"
      presets={[
        { label: "Last 7 days", from: -6, to: 0 },
        { label: "Last 30 days", from: -29, to: 0 },
      ]}
    />
  )
}
