"use client"

import { ColorPicker } from "@/components/snug/color-picker"

export default function Example() {
  return (
    <ColorPicker
      className="w-full max-w-sm"
      label="Brand color"
      presets={["#a9794c", "#b9583c", "#5b6b45", "#4a6a8a", "#232323"]}
    />
  )
}
