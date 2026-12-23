"use client"

import { TextareaField } from "@/components/snug/textarea-field"

export default function Example() {
  return (
    <TextareaField
      className="w-full max-w-sm"
      label="About"
      limit={160}
      description="Shown under your name"
      placeholder="A sentence or two"
    />
  )
}
