"use client"

import { TagInput } from "@/components/snug/tag-input"

export default function Example() {
  return (
    <TagInput
      className="w-full max-w-md"
      label="Tech stack"
      max={3}
      defaultValue={["React", "Tailwind", "TypeScript"]}
    />
  )
}
