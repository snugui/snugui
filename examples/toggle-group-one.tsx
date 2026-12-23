"use client"

import {
  TextAlignCenterIcon,
  TextAlignEndIcon,
  TextAlignStartIcon,
} from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/snug/toggle-group"

export default function Example() {
  return (
    <ToggleGroup defaultValue={["left"]} aria-label="Text goes">
      <ToggleGroupItem value="left" aria-label="Left">
        <TextAlignStartIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Center">
        <TextAlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Right">
        <TextAlignEndIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
