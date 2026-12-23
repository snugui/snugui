"use client"

import { MonthRangePicker } from "@/components/snug/month-picker"

export default function Example() {
  return (
    <MonthRangePicker
      className="w-full max-w-sm"
      label="Compare revenue"
      max="2026-12"
      defaultValue={{ from: "2026-01", to: "2026-06" }}
      presets={[
        { label: "This year", from: "2026-01", to: "2026-12" },
        { label: "Last year", from: "2025-01", to: "2025-12" },
      ]}
    />
  )
}
