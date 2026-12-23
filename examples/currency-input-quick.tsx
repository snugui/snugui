"use client"

import { CurrencyInput } from "@/components/snug/currency-input"

export default function Example() {
  return (
    <CurrencyInput
      className="w-full max-w-sm"
      label="Add credits"
      presets={[5, 20, 50]}
      min={1}
    />
  )
}
