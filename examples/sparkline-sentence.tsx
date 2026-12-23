"use client"

import { Sparkline } from "@/components/snug/sparkline"

export default function Example() {
  return (
    <p className="max-w-sm leading-7">
      Signups went from 12 to 40 this week{" "}
      <Sparkline
        label="Up from 12 to 40"
        tone="good"
        values={[12, 14, 19, 24, 31, 40]}
      />{" "}
      while visits stayed the same.
    </p>
  )
}
