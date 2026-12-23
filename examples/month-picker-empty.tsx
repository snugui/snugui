"use client"

import { MonthPicker } from "@/components/snug/month-picker"

export default function Example() {
  return (
    <MonthPicker
      className="w-full max-w-sm"
      label="Works until"
      min="2026-06"
    />
  )
}
