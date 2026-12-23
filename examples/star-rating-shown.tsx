"use client"

import { Stars } from "@/components/snug/star-rating"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
      <Stars value={5} />
      <Stars value={3.5} />
      <Stars value={1} />
    </div>
  )
}
