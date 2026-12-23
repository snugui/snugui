"use client"

import { SortableList } from "@/components/snug/sortable-list"

export default function Example() {
  return (
    <SortableList
      className="w-full max-w-sm"
      label="What to make first"
      numbered
      defaultItems={[
        {
          id: "dark",
          label: "Dark mode",
          description: "12 people are waiting",
        },
        {
          id: "slack",
          label: "Slack integration",
          description: "4 people are waiting",
        },
        { id: "app", label: "Mobile app", description: "1 person is waiting" },
      ]}
    />
  )
}
