"use client"

import { OtpField } from "@/components/snug/otp-field"

export default function Example() {
  return (
    <OtpField
      label="Code from your email"
      defaultValue="481902"
      error="That's not it. Look again"
      onResend={() => {}}
    />
  )
}
