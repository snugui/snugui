"use client"

import { TextareaField } from "@/components/snug/textarea-field"

export default function Example() {
  return (
    <TextareaField
      className="w-full max-w-md"
      label="Instructions for the agent"
      description="It reads this before every task"
      placeholder="Like “keep it short”"
      rows={2}
    />
  )
}
