"use client"

import { PhoneInput } from "@/components/snug/phone-input"

export default function Example() {
  return (
    <PhoneInput
      className="w-full max-w-sm"
      label="Phone"
      defaultValue="+1 503 555"
      error="A few numbers are missing"
    />
  )
}
