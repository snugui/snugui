"use client"

import { ErrorState } from "@/components/snug/blocks/error-state"

export default function Example() {
  return (
    <ErrorState
      className="w-full max-w-md"
      title="Your projects didn't load"
      details="GET /projects, 503, June 16 at 10:42"
      onRetry={() => new Promise((resolve) => setTimeout(resolve, 900))}
    />
  )
}
