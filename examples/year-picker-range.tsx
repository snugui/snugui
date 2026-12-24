"use client"

import * as React from "react"

import { YearPicker } from "@/components/snug/year-picker"

export default function Example() {
  const [from, setFrom] = React.useState<number | null>(2019)
  const [to, setTo] = React.useState<number | null>(2025)
  return (
    <div className="grid w-full max-w-lg items-start gap-3 sm:grid-cols-2">
      <YearPicker
        label="Compare from"
        value={from}
        onValueChange={setFrom}
        max={to ?? 2026}
      />
      <YearPicker
        label="Up to"
        value={to}
        onValueChange={setTo}
        min={from ?? undefined}
        max={2026}
      />
    </div>
  )
}
