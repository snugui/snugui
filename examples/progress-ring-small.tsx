"use client"

import { ProgressRing } from "@/components/snug/progress-ring"

export default function Example() {
  return (
    <div className="flex items-center gap-3 text-sm">
      <ProgressRing value={3} max={4} label="3 of 4 done" className="size-5" />{" "}
      3 of 4 done
    </div>
  )
}
