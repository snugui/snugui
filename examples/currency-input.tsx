"use client"

import { CurrencyInput } from "@/components/snug/currency-input"

export default function Example() {
  return (
    <CurrencyInput
      className="w-full max-w-sm"
      label="Monthly budget"
      presets={[10, 25, 50, 100]}
      step={5}
      defaultValue={25}
    />
  )
}
