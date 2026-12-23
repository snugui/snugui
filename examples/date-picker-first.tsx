"use client"

import { DatePicker } from "@/components/snug/date-picker"

export default function Example() {
  return (
    <DatePicker
      className="w-full max-w-sm"
      dayFirst
      label="Birthday"
      placeholder="Like 14/06/1990"
    />
  )
}
