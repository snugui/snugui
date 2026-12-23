"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { NumberStepper } from "@/components/snug/number-stepper"

export default function Example() {
  const [count, setCount] = React.useState(1)
  return count ? (
    <NumberStepper
      label="Oak tray"
      value={count}
      onValueChange={setCount}
      onRemove={() => setCount(0)}
    />
  ) : (
    <Button variant="secondary" onClick={() => setCount(1)}>
      Put it back
    </Button>
  )
}
