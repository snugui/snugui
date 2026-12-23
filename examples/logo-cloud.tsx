"use client"

import { LogoCloud } from "@/components/snug/blocks/logo-cloud"

export default function Example() {
  return (
    <LogoCloud
      title="They answer their customers with Orbit"
      logos={[
        "Fernway",
        "Fieldnotes",
        "Tidewater",
        "Brightpath",
        "Northroom",
      ].map((name) => ({ name }))}
    />
  )
}
