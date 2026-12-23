"use client"

import { RadioCards } from "@/components/snug/radio-cards"

export default function Example() {
  return (
    <RadioCards
      className="w-full max-w-md"
      label="Where should it run?"
      defaultValue="express"
      options={[
        {
          value: "standard",
          label: "Shared",
          description: "Starts in a second",
          trailing: "Free",
          details: "Best for small projects. You can move later.",
        },
        {
          value: "express",
          label: "Dedicated",
          description: "Only for you",
          trailing: "$49",
          details: "Your own machine, in the region you pick.",
        },
        {
          value: "pickup",
          label: "Your own cloud",
          description: "Takes about an hour",
          trailing: "Free",
          details: "We install it in your account and keep it up to date.",
        },
      ]}
    />
  )
}
