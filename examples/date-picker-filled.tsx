"use client"

import { DatePicker } from "@/components/snug/date-picker"

export default function Example() {
  return (
    <DatePicker
      className="w-full max-w-sm"
      label="Publish on"
      today="2026-06-16"
      defaultValue="2026-06-19"
    />
  )
}
