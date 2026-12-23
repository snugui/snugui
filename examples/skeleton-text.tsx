"use client"

import { Skeleton } from "@/components/snug/skeleton"

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-2.5">
      <Skeleton className="h-6 w-48" />
      <Skeleton className="mt-2 h-4" />
      <Skeleton className="h-4 w-11/12" />
      <Skeleton className="h-4 w-3/5" />
    </div>
  )
}
