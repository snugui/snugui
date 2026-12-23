"use client"

import { RadioCards } from "@/components/snug/radio-cards"

export default function Example() {
  return (
    <RadioCards
      className="w-full max-w-md"
      label="Size"
      defaultValue="m"
      options={[
        { value: "s", label: "Small", description: "30 cm", trailing: "$38" },
        { value: "m", label: "Medium", description: "40 cm", trailing: "$48" },
        {
          value: "l",
          label: "Large",
          description: "Back in July",
          trailing: "$62",
          disabled: true,
        },
      ]}
    />
  )
}
