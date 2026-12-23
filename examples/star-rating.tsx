"use client"

import { StarRating } from "@/components/snug/star-rating"

export default function Example() {
  return (
    <StarRating
      className="w-full max-w-xs"
      label="How was your first week?"
      defaultValue={4}
    />
  )
}
