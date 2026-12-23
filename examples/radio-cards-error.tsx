"use client"

import { RadioCards } from "@/components/snug/radio-cards"

export default function Example() {
  return (
    <RadioCards
      className="w-full max-w-sm"
      label="Who can see this?"
      error="Pick one to go on"
      options={[
        { value: "yes", label: "Everyone in Orbit" },
        { value: "no", label: "Only me" },
      ]}
    />
  )
}
