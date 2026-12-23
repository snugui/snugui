"use client"

import { SliderField } from "@/components/snug/slider-field"

export default function Example() {
  return (
    <SliderField
      className="w-full max-w-md"
      label="Team size"
      min={1}
      max={100}
      defaultValue={25}
      formatValue={(value) => (value === 1 ? "Just you" : `${value} people`)}
      renderHint={(value) => `$${value * 5} a month`}
    />
  )
}
