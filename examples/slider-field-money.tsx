"use client"

import { SliderField } from "@/components/snug/slider-field"

export default function Example() {
  return (
    <SliderField
      className="w-full max-w-md"
      label="Budget"
      min={0}
      max={500}
      step={10}
      defaultValue={120}
      formatValue={(value) => (value === 0 ? "Nothing yet" : `Up to $${value}`)}
    />
  )
}
