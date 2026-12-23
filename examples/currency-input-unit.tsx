"use client"

import { CurrencyInput } from "@/components/snug/currency-input"

export default function Example() {
  return (
    <CurrencyInput
      className="w-full max-w-sm"
      label="File size limit"
      symbol=""
      unit="GB"
      decimals={1}
      step={0.5}
      defaultValue={2.5}
    />
  )
}
