"use client"

import { Separator } from "@/components/snug/separator"

export default function Example() {
  return (
    <div className="flex h-5 items-center gap-4 text-sm">
      <span>v2.4.0</span>
      <Separator orientation="vertical" />
      <span>12 changes</span>
      <Separator orientation="vertical" />
      <span>3 hours ago</span>
    </div>
  )
}
