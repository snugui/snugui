"use client"

import { CountryFlag } from "@/components/snug/country-flag"
import { SelectField } from "@/components/snug/select-field"
import * as flags from "@/components/snug/lib/flags"

const names = new Intl.DisplayNames("en", { type: "region" })
const countries = Object.keys(flags)
  .map((code) => ({
    value: code,
    label: names.of(code) ?? code,
    leading: <CountryFlag code={code} flags={flags} />,
  }))
  .toSorted((one, two) => one.label.localeCompare(two.label, "en"))

export default function Example() {
  return (
    <SelectField
      className="w-full max-w-sm"
      label="Country"
      options={countries}
      defaultValue="BR"
    />
  )
}
