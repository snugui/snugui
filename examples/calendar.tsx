"use client"

import * as React from "react"

import { Calendar } from "@/components/snug/calendar"
import { Card } from "@/components/snug/card"

export default function Example() {
  const [day, setDay] = React.useState<Date>()
  return (
    <Card className="w-fit py-0">
      <Calendar mode="single" selected={day} onSelect={setDay} />
    </Card>
  )
}
