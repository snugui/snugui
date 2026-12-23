"use client"

import { OtpField } from "@/components/snug/otp-field"

export default function Example() {
  return (
    <OtpField
      className="w-full max-w-sm"
      label="Code from your TV"
      description="The code on your TV"
      length={8}
      letters
    />
  )
}
