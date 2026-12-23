"use client"

import { Input } from "@/components/snug/input"

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-3">
      <Input aria-label="Email" type="email" placeholder="you@home.com" />
      <Input aria-label="Photo" type="file" />
      <Input aria-label="Workspace ID" defaultValue="ws_20418" disabled />
    </div>
  )
}
