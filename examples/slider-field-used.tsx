"use client"

import { SliderField } from "@/components/snug/slider-field"

const used = 58

export default function Example() {
  return (
    <SliderField
      className="w-full max-w-md"
      label="Stop spending at"
      min={0}
      max={200}
      step={5}
      defaultValue={80}
      used={used}
      formatValue={(limit) => `$${limit}`}
      renderHint={(limit) =>
        limit > used
          ? `$${used} used, $${limit - used} left`
          : `$${used} used, it stops now`
      }
    />
  )
}
