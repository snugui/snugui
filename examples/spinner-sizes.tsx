"use client"

import { Spinner } from "@/components/snug/spinner"

export default function Example() {
  return (
    <div className="flex items-center gap-6 text-muted-foreground">
      <Spinner className="size-4" />
      <Spinner className="size-6" />
      <Spinner className="size-8" />
    </div>
  )
}
