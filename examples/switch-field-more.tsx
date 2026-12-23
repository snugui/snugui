"use client"

import { SwitchField } from "@/components/snug/switch-field"
import { TextField } from "@/components/snug/text-field"

export default function Example() {
  return (
    <SwitchField
      className="w-full max-w-md"
      label="Custom domain"
      checkedDescription="Your own address"
      uncheckedDescription="Uses orbit.example"
      defaultChecked
    >
      <TextField label="Domain" />
    </SwitchField>
  )
}
