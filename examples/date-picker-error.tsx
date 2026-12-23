"use client"

import { DatePicker } from "@/components/snug/date-picker"

export default function Example() {
  return (
    <DatePicker
      className="w-full max-w-sm"
      label="Send on"
      today="2026-06-16"
      defaultValue="2026-06-14"
      error="That day is already over"
    />
  )
}
