"use client"

import * as React from "react"

import { Calendar } from "@/components/snug/calendar"

export default function Example() {
  const [day, setDay] = React.useState<Date | undefined>(new Date(1990, 2, 7))
  return (
    <Calendar
      mode="single"
      className="surface"
      captionLayout="dropdown"
      startMonth={new Date(1930, 0)}
      endMonth={new Date(2026, 11)}
      defaultMonth={day}
      selected={day}
      onSelect={setDay}
    />
  )
}
