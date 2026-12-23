"use client"

import { DatePicker } from "@/components/snug/date-picker"
import { LocaleProvider } from "@/components/snug/locale-provider"

export default function Example() {
  return (
    <LocaleProvider locale="es-ES">
      <DatePicker
        className="w-full max-w-sm"
        label="Fecha de inicio"
        placeholder="Prueba “mañana” o “10 de julio”"
        defaultValue="2026-07-10"
        today="2026-06-30"
      />
    </LocaleProvider>
  )
}
