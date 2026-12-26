"use client"

import { CircularSlider } from "@/components/snug/circular-slider"

export default function Example() {
  return (
    <CircularSlider
      className="max-w-56"
      shape="round"
      label="Volume"
      defaultValue={40}
      formatValue={(volume) => `${volume}%`}
      renderHint={(volume) => (volume ? "Kitchen speaker" : "Muted")}
      colors={["var(--foreground)", "var(--foreground)"]}
    />
  )
}
