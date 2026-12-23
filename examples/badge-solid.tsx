"use client"

import { Badge } from "@/components/snug/badge"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge variant="solid">New</Badge>
      <Badge>12</Badge>
      <Badge variant="ghost">Draft</Badge>
    </div>
  )
}
