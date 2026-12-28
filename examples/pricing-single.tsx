"use client"

import { PricingSingle } from "@/components/snug/blocks/pricing-single"
import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <PricingSingle
      title="Pay once. Use it forever"
      text="Every icon we have drawn, and every one we draw later."
      price="$60"
      per="once"
      features={[
        "1,400 icons",
        "Four line widths",
        "SVG and React files",
        "All updates",
        "Unlimited projects",
        "Help by email",
      ]}
      action={<Button size="lg">Get access</Button>}
      promise="Use it for your own work and for clients."
    />
  )
}
