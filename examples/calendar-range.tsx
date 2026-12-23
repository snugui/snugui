"use client"

import * as React from "react"

import { Calendar } from "@/components/snug/calendar"
import { Card } from "@/components/snug/card"

export default function Example() {
  const [days, setDays] = React.useState<
    { from: Date | undefined; to?: Date } | undefined
  >({ from: new Date(2026, 5, 9), to: new Date(2026, 5, 14) })
  return (
    <Card className="p-3">
      <Calendar
        mode="range"
        defaultMonth={new Date(2026, 5)}
        selected={days}
        onSelect={setDays}
      />
    </Card>
  )
}
