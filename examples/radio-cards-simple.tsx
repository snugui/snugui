"use client"

import { RadioCards } from "@/components/snug/radio-cards"

export default function Example() {
  return (
    <RadioCards
      className="w-full max-w-sm"
      label="How big is your team?"
      options={[
        { value: "me", label: "Just me" },
        { value: "few", label: "2 to 5" },
        { value: "many", label: "More than 5" },
      ]}
    />
  )
}
