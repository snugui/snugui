"use client"

import { ChipGroup } from "@/components/snug/chip-group"

export default function Example() {
  return (
    <ChipGroup
      className="w-full max-w-md"
      label="Sizes"
      options={[
        "36",
        "37",
        { value: "38", label: "38", disabled: true },
        "39",
        "40",
        { value: "41", label: "41", disabled: true },
        "42",
      ]}
    />
  )
}
