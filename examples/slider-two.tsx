"use client"

import { Slider } from "@/components/snug/slider"

export default function Example() {
  return (
    <Slider
      className="w-full max-w-xs"
      aria-label="Price"
      defaultValue={[20, 80]}
    />
  )
}
