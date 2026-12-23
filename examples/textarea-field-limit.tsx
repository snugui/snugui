"use client"

import { TextareaField } from "@/components/snug/textarea-field"

export default function Example() {
  return (
    <TextareaField
      className="w-full max-w-md"
      label="About your company"
      limit={120}
      defaultValue="Support software for teams that like to answer fast. Made by five people in Lisbon."
    />
  )
}
