"use client"

import { FooterLargeText } from "@/components/snug/blocks/footer-large-text"

export default function Example() {
  return (
    <FooterLargeText
      name="Orbit"
      description="Orbit, 2026"
      links={[
        { label: "Product", href: "#product" },
        { label: "Pricing", href: "#pricing" },
        { label: "Docs", href: "#docs" },
        { label: "Privacy", href: "#privacy" },
      ]}
    />
  )
}
