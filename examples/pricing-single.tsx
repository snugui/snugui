"use client"

import { PricingSingle } from "@/components/snug/blocks/pricing-single"
import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <PricingSingle
      title="Pay once. Use it forever"
      text="Every component, every block and everything we add later."
      price="$240"
      per="once"
      features={[
        "192 components",
        "112 blocks",
        "13 full screens",
        "All updates",
        "Unlimited projects",
        "Help by email",
      ]}
      action={<Button size="lg">Get access</Button>}
      promise="Use it for your own work and for clients."
    />
  )
}
