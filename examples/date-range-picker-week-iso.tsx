"use client"

import { DateRangePicker } from "@/components/snug/date-range-picker"
import { LocaleProvider } from "@/components/snug/locale-provider"

export default function Example() {
  return (
    <LocaleProvider locale="de-DE">
      <DateRangePicker
        className="w-full max-w-sm"
        label="Lieferung in"
        placeholder="Woche wählen"
        unit="week"
        // The last ISO week of 2026 ends in 2027.
        defaultValue={{ from: "2026-12-28", to: "2027-01-03" }}
      />
    </LocaleProvider>
  )
}
