"use client"

import { Footer } from "@/components/snug/site-parts"

export default function Example() {
  return (
    <Footer
      className="w-full"
      name="Orbit"
      text="A calm place to answer your customers."
      groups={[
        {
          name: "Product",
          links: [
            { label: "Features", href: "#features" },
            { label: "Pricing", href: "#pricing" },
          ],
        },
        {
          name: "Company",
          links: [{ label: "Contact", href: "#contact" }],
        },
      ]}
    />
  )
}
