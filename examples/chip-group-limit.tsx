"use client"

import { ChipGroup } from "@/components/snug/chip-group"

export default function Example() {
  return (
    <ChipGroup
      className="w-full max-w-md"
      label="What matters most?"
      max={2}
      options={["Price", "Speed", "Security", "Integrations", "Support"]}
      defaultValue={["Speed"]}
    />
  )
}
