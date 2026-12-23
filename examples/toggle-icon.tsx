"use client"

import { HeartIcon } from "lucide-react"

import { Toggle } from "@/components/snug/toggle"

export default function Example() {
  return (
    <Toggle
      aria-label="Save for later"
      className="aria-pressed:[&_svg]:fill-current"
    >
      <HeartIcon />
    </Toggle>
  )
}
