"use client"

import { TagInput } from "@/components/snug/tag-input"

export default function Example() {
  return (
    <TagInput
      className="w-full max-w-md"
      label="Tags"
      placeholder="Like “bug”"
      defaultValue={["Bug", "Billing"]}
      ideas={["Urgent", "Design", "Docs", "Feature", "Mobile", "API"]}
    />
  )
}
