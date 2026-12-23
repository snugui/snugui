"use client"

import { StarRating } from "@/components/snug/star-rating"

export default function Example() {
  return (
    <StarRating
      className="w-full max-w-sm"
      label="How was the answer?"
      error="Pick a star first"
    />
  )
}
