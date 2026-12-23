"use client"

import { TimePicker } from "@/components/snug/time-picker"

export default function Example() {
  return (
    <TimePicker
      className="w-full max-w-sm"
      label="Send at"
      presets={["09:00", "12:30", "17:00"]}
    />
  )
}
