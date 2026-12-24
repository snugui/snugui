"use client"

import { YearPicker } from "@/components/snug/year-picker"

export default function Example() {
  return (
    <YearPicker
      className="w-full max-w-sm"
      label="Report for"
      defaultValue={2025}
      max={2026}
    />
  )
}
