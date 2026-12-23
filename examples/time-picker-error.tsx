"use client"

import { TimePicker } from "@/components/snug/time-picker"

export default function Example() {
  return (
    <TimePicker
      className="w-full max-w-sm"
      label="Start the backup at"
      defaultValue="22:30"
      error="Pick a time before 8 pm"
    />
  )
}
