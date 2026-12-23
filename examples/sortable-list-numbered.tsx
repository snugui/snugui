"use client"

import { SortableList } from "@/components/snug/sortable-list"

export default function Example() {
  return (
    <SortableList
      className="w-full max-w-sm"
      numbered
      label="What first?"
      defaultItems={[
        { id: "1", label: "Answer Emma" },
        { id: "2", label: "Review the pull request" },
        { id: "3", label: "Write the changelog" },
      ]}
    />
  )
}
