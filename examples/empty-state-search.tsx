"use client"

import { Button } from "@/components/snug/button"
import { EmptyState } from "@/components/snug/empty-state"

export default function Example() {
  return (
    <EmptyState
      className="w-full max-w-md"
      title="Nothing for “biling”"
      description="Did you mean “billing”?"
      action={<Button variant="secondary">Search for billing</Button>}
    />
  )
}
