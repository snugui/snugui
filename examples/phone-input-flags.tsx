"use client"

import { PhoneInput } from "@/components/snug/phone-input"
import * as flags from "@/components/snug/lib/flags"

export default function Example() {
  return (
    <PhoneInput
      className="w-full max-w-sm"
      label="Phone"
      country="BR"
      flags={flags}
    />
  )
}
