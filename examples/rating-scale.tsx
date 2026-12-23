"use client"

import { RatingScale } from "@/components/snug/rating-scale"

export default function Example() {
  return (
    <RatingScale
      className="w-full max-w-md"
      label="Would you tell a friend about us?"
      defaultValue={8}
      labels={["Never", "Not really", "Maybe", "Probably", "Already did"]}
    />
  )
}
