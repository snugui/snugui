"use client"

import { Reasoning } from "@/components/snug/reasoning"

export default function Example() {
  return (
    <div className="grid gap-6">
      <Reasoning now="Reading 12 tickets" />
      <Reasoning now="" duration={8}>
        Emma asked twice about the export, so that comes first. Hugo wants dark
        mode, which we don&apos;t have yet.
      </Reasoning>
    </div>
  )
}
