"use client"

import { ColorPicker } from "@/components/snug/color-picker"

export default function Example() {
  return (
    <ColorPicker
      className="w-full max-w-sm"
      label="Brand color"
      defaultValue="#b8573b"
      presets={["#1f1f1f", "#b8573b", "#4a5d3a", "#3b6ea5"]}
    />
  )
}
