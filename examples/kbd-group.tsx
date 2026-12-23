"use client"

import { Kbd, KbdGroup } from "@/components/snug/kbd"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
      <span className="flex items-center gap-2">
        Search{" "}
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </span>
      <span className="flex items-center gap-2">
        Send{" "}
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>Enter</Kbd>
        </KbdGroup>
      </span>
    </div>
  )
}
