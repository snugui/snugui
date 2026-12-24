"use client"

import { YearPicker } from "@/components/snug/year-picker"

export default function Example() {
  return (
    <YearPicker
      className="w-full max-w-sm"
      label="Year of birth"
      autoComplete="bday-year"
      placeholder="Like 1990"
      min={1906}
      max={2008}
    />
  )
}
