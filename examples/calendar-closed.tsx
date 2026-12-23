"use client"

import * as React from "react"

import { Calendar } from "@/components/snug/calendar"
import { Card } from "@/components/snug/card"

export default function Example() {
  const [day, setDay] = React.useState<Date | undefined>(new Date(2026, 5, 16))
  return (
    <Card className="p-3">
      <Calendar
        mode="single"
        defaultMonth={new Date(2026, 5)}
        selected={day}
        onSelect={setDay}
        disabled={{ dayOfWeek: [0, 6] }}
      />
    </Card>
  )
}
