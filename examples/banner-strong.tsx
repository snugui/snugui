"use client"

import { Banner } from "@/components/snug/banner"

export default function Example() {
  return (
    <Banner
      tone="strong"
      className="rounded-2xl"
      action={<a href="#annual">See the plans</a>}
    >
      Two months free when you pay by the year.
    </Banner>
  )
}
