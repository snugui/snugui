"use client"

import { Marquee } from "@/components/snug/marquee"

export default function Example() {
  return (
    <Marquee className="w-full max-w-2xl">
      {["Fernway", "Fieldnotes", "Tidewater", "Brightpath", "Northroom"].map(
        (name) => (
          <span
            key={name}
            className="px-3 text-lg font-medium tracking-[-0.02em] whitespace-nowrap text-muted-foreground"
          >
            {name}
          </span>
        )
      )}
    </Marquee>
  )
}
