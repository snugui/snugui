"use client"

import { OtpField } from "@/components/snug/otp-field"

export default function Example() {
  return (
    <OtpField
      className="w-full max-w-sm"
      label="Code from your phone"
      description="Any code but 000000 works"
      onResend={() => {}}
      onCheck={async (code) => {
        // Ask your server here.
        await new Promise((resolve) => setTimeout(resolve, 1200))
        if (code === "000000") throw new Error("That code isn't right")
      }}
    />
  )
}
