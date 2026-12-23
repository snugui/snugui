"use client"

import { SelectField } from "@/components/snug/select-field"

export default function Example() {
  return (
    <SelectField
      className="w-full max-w-sm"
      label="Size"
      error="Pick a size first"
      options={[
        { value: "s", label: "Small" },
        { value: "m", label: "Medium" },
        { value: "l", label: "Large" },
      ]}
    />
  )
}
