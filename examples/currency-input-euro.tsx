"use client"

import { CurrencyInput } from "@/components/snug/currency-input"
import { LocaleProvider } from "@/components/snug/locale-provider"

export default function Example() {
  return (
    <LocaleProvider locale="de-DE" currency="EUR">
      <CurrencyInput
        className="w-full max-w-sm"
        label="Budget im Monat"
        presets={[250, 500, 1000]}
        step={50}
        defaultValue={1250.5}
      />
    </LocaleProvider>
  )
}
