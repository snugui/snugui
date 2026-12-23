"use client"

import { CurrencyInput } from "@/components/snug/currency-input"

export default function Example() {
  return (
    <CurrencyInput
      className="w-full max-w-sm"
      label="Refund"
      defaultValue={80}
      max={48}
      error="At most $48 for this invoice"
    />
  )
}
