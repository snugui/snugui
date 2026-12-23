"use client"

import { DateRangePicker } from "@/components/snug/date-range-picker"

export default function Example() {
  return (
    <DateRangePicker
      className="w-full max-w-sm"
      label="Your stay"
      unit="night"
      presets={[
        { label: "Tonight", from: 0, to: 1 },
        { label: "The next 7 nights", from: 0, to: 7 },
      ]}
    />
  )
}
