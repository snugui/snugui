"use client"

import { TagInput } from "@/components/snug/tag-input"

export default function Example() {
  return (
    <TagInput
      className="w-full max-w-md"
      label="Tags"
      error="Add one, so people can find it"
      ideas={["Bug", "Docs"]}
    />
  )
}
