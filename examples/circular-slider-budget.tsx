"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { CircularSlider } from "@/components/snug/circular-slider"

const saved = 1200

export default function Example() {
  const [budget, setBudget] = React.useState(saved)
  return (
    <div className="grid w-full max-w-64 justify-items-center gap-6">
      <CircularSlider
        label="Monthly budget"
        min={200}
        max={3000}
        step={50}
        value={budget}
        onValueChange={setBudget}
        formatValue={(amount) => `$${amount.toLocaleString("en-US")}`}
        renderHint={(amount) => `$${Math.round(amount / 30)} a day`}
      />
      <Button
        variant="secondary"
        disabled={budget === saved}
        onClick={() => setBudget(saved)}
      >
        Back to ${saved.toLocaleString("en-US")}
      </Button>
    </div>
  )
}
