"use client"

import { CircularSlider } from "@/components/snug/circular-slider"

const now = 19

export default function Example() {
  return (
    <CircularSlider
      label="Living room"
      min={15}
      max={27}
      step={0.5}
      defaultValue={21.5}
      formatValue={(degrees) => `${degrees.toFixed(1)}°`}
      renderHint={(degrees) =>
        degrees > now
          ? `Warming up from ${now}°`
          : degrees < now
            ? `Cooling down from ${now}°`
            : "Just right"
      }
      colors={[
        "color-mix(in oklab, var(--chart-3), white 30%)",
        "color-mix(in oklab, var(--chart-3), var(--negative-fill) 45%)",
      ]}
    />
  )
}
