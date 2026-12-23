"use client"

import { PasswordInput } from "@/components/snug/password-input"

export default function Example() {
  return (
    <PasswordInput
      className="w-full max-w-sm"
      showStrength
      label="New password"
      defaultValue="mango"
    />
  )
}
