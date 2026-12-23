"use client"

import * as React from "react"

import { Banner } from "@/components/snug/banner"
import { Button } from "@/components/snug/button"
import { Navbar } from "@/components/snug/site-parts"

export default function Example() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="w-full">
      {open && (
        <Banner
          tone="strong"
          action={<a href="#news">See what is new</a>}
          onClose={() => setOpen(false)}
        >
          Orbit now answers in 12 languages.
        </Banner>
      )}
      <Navbar
        name="Orbit"
        links={[
          { label: "Features", href: "#features" },
          { label: "Pricing", href: "#pricing" },
          { label: "Docs", href: "#docs" },
        ]}
        action={<Button>Start</Button>}
      />
    </div>
  )
}
