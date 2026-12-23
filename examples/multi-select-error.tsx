"use client"

import { MultiSelect } from "@/components/snug/select-field"

export default function Example() {
  return (
    <MultiSelect
      className="w-full max-w-sm"
      label="Regions"
      error="Pick at least one region"
      options={["Frankfurt", "Ohio", "Singapore", "Sydney"].map((label) => ({
        value: label,
        label,
      }))}
    />
  )
}
