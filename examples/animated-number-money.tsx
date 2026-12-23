"use client"

import * as React from "react"

import { AnimatedNumber } from "@/components/snug/animated-number"
import { Switch } from "@/components/snug/switch"

export default function Example() {
  const [yearly, setYearly] = React.useState(false)
  return (
    <div className="grid justify-items-center gap-5">
      <AnimatedNumber
        value={yearly ? 288 : 30}
        format={{
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }}
        className="text-5xl leading-none font-medium tracking-[-0.05em]"
      />
      <label className="flex items-center gap-3 text-sm">
        <Switch checked={yearly} onCheckedChange={setYearly} /> Pay by the year
      </label>
    </div>
  )
}
