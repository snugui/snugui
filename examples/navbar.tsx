"use client"

import { Button } from "@/components/snug/button"
import { Navbar } from "@/components/snug/site-parts"

export default function Example() {
  return (
    <Navbar
      className="w-full"
      name="Orbit"
      links={[
        { label: "Features", href: "#features" },
        { label: "Pricing", href: "#pricing" },
        { label: "Docs", href: "#docs" },
      ]}
      action={<Button>Start</Button>}
    />
  )
}
