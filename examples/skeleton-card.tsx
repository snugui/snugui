"use client"

import { Card } from "@/components/snug/card"
import { Skeleton } from "@/components/snug/skeleton"

export default function Example() {
  return (
    <Card className="w-full max-w-xs gap-0 overflow-hidden py-0">
      <Skeleton className="h-40 rounded-none" />
      <div className="grid gap-2 p-5">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-20" />
      </div>
    </Card>
  )
}
