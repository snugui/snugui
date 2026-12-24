"use client"

import { YearPicker } from "@/components/snug/year-picker"

export default function Example() {
  return (
    <YearPicker
      className="w-full max-w-sm"
      label="Year your van was built"
      defaultValue={2011}
      min={2003}
      max={2024}
      // None were built in these years.
      blocked={[2010, 2011, 2020]}
    />
  )
}
