"use client"

import { SortableList } from "@/components/snug/sortable-list"

export default function Example() {
  return (
    <SortableList
      className="w-full max-w-md"
      label="Columns in your table"
      defaultItems={[
        {
          id: "name",
          label: "Name",
          description: "Always shown",
        },
        {
          id: "plan",
          label: "Plan",
          description: "Free, Pro or Team",
        },
        {
          id: "seen",
          label: "Last seen",
          description: "Sorted by default",
        },
      ]}
    />
  )
}
