"use client"

import { ProgressRing } from "@/components/snug/progress-ring"

export default function Example() {
  return (
    <div className="flex items-center gap-8">
      <ProgressRing value={0} label="Not started" className="size-16" />
      <ProgressRing value={45} label="45%" className="size-16" />
      <ProgressRing value={100} label="Done" className="size-16" />
    </div>
  )
}
