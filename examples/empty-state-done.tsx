"use client"

import { EmptyState } from "@/components/snug/empty-state"

export default function Example() {
  return (
    <EmptyState
      className="w-full max-w-md"
      title="Inbox zero"
      description="New tickets show up here by themselves."
    />
  )
}
