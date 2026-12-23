"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { AnimatedNumber } from "@/components/snug/animated-number"

export default function Example() {
  const [value, setValue] = React.useState(1284)
  return (
    <div className="grid justify-items-center gap-6">
      <AnimatedNumber
        value={value}
        className="text-6xl leading-none font-medium tracking-[-0.05em]"
      />
      <Button variant="secondary" onClick={() => setValue((now) => now + 37)}>
        37 more
      </Button>
    </div>
  )
}
