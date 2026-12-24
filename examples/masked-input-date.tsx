"use client"

import * as React from "react"

import { MaskedInput } from "@/components/snug/masked-input"

/** February 30 fits the pattern, and still there is no such day. */
function isDay(plain: string) {
  const [day, month, year] = [
    plain.slice(0, 2),
    plain.slice(2, 4),
    plain.slice(4),
  ]
  const date = new Date(`${year}-${month}-${day}`)
  return !Number.isNaN(date.getTime()) && date.getUTCDate() === Number(day)
}

export default function Example() {
  const [error, setError] = React.useState<string>()
  return (
    <MaskedInput
      className="w-full max-w-sm"
      label="Passport valid until"
      mask="00/00/0000"
      hint="DD/MM/YYYY"
      defaultValue="1408"
      error={error}
      onValueChange={(plain, { complete }) =>
        setError(
          complete && !isDay(plain) ? "This day doesn't exist" : undefined
        )
      }
    />
  )
}
