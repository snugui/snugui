"use client"

import * as React from "react"

import { CurrencyInput } from "@/components/snug/currency-input"
import { DatePicker } from "@/components/snug/date-picker"
import { LocaleProvider } from "@/components/snug/locale-provider"
import { SelectField } from "@/components/snug/select-field"

const places = [
  { value: "en-US", label: "United States", currency: "USD" },
  { value: "de-DE", label: "Germany", currency: "EUR" },
  { value: "ja-JP", label: "Japan", currency: "JPY" },
  { value: "pt-BR", label: "Brazil", currency: "BRL" },
  { value: "ar-EG", label: "Egypt", currency: "EGP" },
]

export default function Example() {
  const [locale, setLocale] = React.useState("de-DE")
  const place = places.find((one) => one.value === locale) ?? places[0]
  return (
    <div
      dir={locale === "ar-EG" ? "rtl" : "ltr"}
      className="grid w-full max-w-sm gap-4"
    >
      <SelectField
        label="Your customer is in"
        options={places}
        value={locale}
        onValueChange={(value) => setLocale(value ?? "en-US")}
      />
      <LocaleProvider key={locale} locale={locale} currency={place!.currency}>
        <CurrencyInput label="Budget" defaultValue={1250.5} max={99999} />
        <DatePicker
          label="Starts on"
          defaultValue="2026-07-10"
          today="2026-06-30"
        />
      </LocaleProvider>
    </div>
  )
}
