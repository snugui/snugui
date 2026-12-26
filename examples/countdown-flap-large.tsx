"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { Countdown } from "@/components/snug/countdown"

export default function Example() {
  const [to, setTo] = React.useState<Date>()
  return (
    <div className="grid justify-items-center gap-8">
      {to && (
        <Countdown
          key={to.getTime()}
          variant="flap"
          to={to}
          over={<span className="text-4xl">Happy new year</span>}
          className="min-h-[1.7em] items-center text-[clamp(5rem,20vw,11rem)]"
        />
      )}
      <Button
        variant="secondary"
        onClick={() => setTo(new Date(Date.now() + 12_000))}
      >
        {to ? "Again" : "Start twelve seconds"}
      </Button>
    </div>
  )
}
