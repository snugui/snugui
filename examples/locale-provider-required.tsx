"use client"

import { CurrencyInput } from "@/components/snug/currency-input"
import { LocaleProvider } from "@/components/snug/locale-provider"
import { TextField } from "@/components/snug/text-field"

export default function Example() {
  return (
    <LocaleProvider locale="de-DE" currency="EUR" requiredMark="(Pflichtfeld)">
      <div lang="de" className="grid w-full max-w-sm gap-3">
        <TextField label="Name" required />
        <CurrencyInput label="Budget" required />
        <TextField label="Firma" />
      </div>
    </LocaleProvider>
  )
}
