"use client"

import { MonthPicker } from "@/components/snug/month-picker"

export default function Example() {
  return (
    <MonthPicker
      className="w-full max-w-sm"
      label="Report for"
      defaultValue="2026-05"
      max="2026-06"
    />
  )
}
