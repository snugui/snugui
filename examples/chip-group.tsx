"use client"

import { ChipGroup } from "@/components/snug/chip-group"

export default function Example() {
  return (
    <ChipGroup
      className="w-full max-w-md"
      label="What do you want to learn?"
      max={3}
      defaultValue={["Drawing", "Cooking"]}
      options={[
        "Drawing",
        "Photography",
        "Cooking",
        "Languages",
        "Music",
        "Writing",
      ]}
    />
  )
}
