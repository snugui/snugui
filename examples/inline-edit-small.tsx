"use client"

import { InlineEdit } from "@/components/snug/inline-edit"

export default function Example() {
  return (
    <dl className="grid grid-cols-[6rem_1fr] items-center gap-y-3 text-sm">
      <dt className="text-muted-foreground">Phone</dt>
      <dd>
        <InlineEdit label="phone" defaultValue="+351 912 345 678" />
      </dd>
      <dt className="text-muted-foreground">Website</dt>
      <dd>
        <InlineEdit label="website" placeholder="Add a website" />
      </dd>
    </dl>
  )
}
