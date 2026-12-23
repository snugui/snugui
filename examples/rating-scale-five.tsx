"use client"

import { RatingScale } from "@/components/snug/rating-scale"

export default function Example() {
  return (
    <RatingScale
      className="w-full max-w-sm"
      label="How easy was the setup?"
      from={1}
      to={5}
      labels={["Hard", "Okay", "Easy"]}
    />
  )
}
