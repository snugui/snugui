"use client"

import { SearchIcon } from "lucide-react"

import { NavbarCentered } from "@/components/snug/blocks/navbar-centered"
import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <NavbarCentered
      name="Orbit"
      links={[
        { label: "Product", href: "#product" },
        { label: "Pricing", href: "#pricing" },
        { label: "Docs", href: "#docs" },
      ]}
      action={
        <Button variant="ghost" size="icon" aria-label="Search">
          <SearchIcon />
        </Button>
      }
    />
  )
}
