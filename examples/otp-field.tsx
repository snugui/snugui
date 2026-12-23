"use client"

import * as React from "react"

import { OtpField } from "@/components/snug/otp-field"

export default function Example() {
  const [wrong, setWrong] = React.useState(false)
  return (
    <OtpField
      className="w-full max-w-sm"
      label="Code from your phone"
      description="Any code but 000000 works"
      onValueChange={() => setWrong(false)}
      onComplete={(code) => setWrong(code === "000000")}
      error={wrong ? "That code isn't right" : undefined}
      onResend={() => {}}
    />
  )
}
