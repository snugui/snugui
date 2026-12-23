"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { Countdown } from "@/components/snug/countdown"

export default function Example() {
  const [to, setTo] = React.useState<Date>()
  return (
    <div className="grid justify-items-start gap-5">
      {to && <Countdown key={to.getTime()} to={to} over="It's over" />}
      <Button
        size="sm"
        variant="secondary"
        onClick={() => setTo(new Date(Date.now() + 9_000))}
      >
        {to ? "Again" : "Start nine seconds"}
      </Button>
    </div>
  )
}
