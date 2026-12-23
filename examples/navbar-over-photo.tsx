"use client"

import { Button } from "@/components/snug/button"
import { Navbar } from "@/components/snug/site-parts"

export default function Example() {
  return (
    // "dark" makes everything on the photo light. The page around it stays.
    <div className="dark relative h-96 w-full overflow-hidden rounded-3xl bg-[oklch(0.3_0.03_60)] text-foreground">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/demo/tray.svg"
        alt=""
        className="absolute inset-0 size-full object-cover opacity-30"
      />
      <Navbar
        name="Studio Maya"
        className="[&_a]:text-foreground"
        links={[
          { label: "Shop", href: "#shop" },
          { label: "How we make it", href: "#make" },
          { label: "Visit", href: "#visit" },
        ]}
        action={<Button variant="secondary">Cart</Button>}
      />
      <p className="absolute bottom-8 left-5 max-w-sm text-3xl leading-9 font-medium tracking-[-0.035em] text-balance md:left-8">
        Made from one piece of wood
      </p>
    </div>
  )
}
