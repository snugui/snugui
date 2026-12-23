"use client"

import { Button } from "@/components/snug/button"
import { PricingCards } from "@/components/snug/pricing-cards"

export default function Example() {
  return (
    <PricingCards
      className="w-full"
      plans={[
        {
          name: "Starter",
          description: "For trying things out",
          monthly: 0,
          yearly: 0,
          features: ["1 workspace", "3 projects"],
          action: () => <Button variant="secondary">Start for free</Button>,
        },
        {
          name: "Team",
          description: "For teams that ship every day",
          monthly: 36,
          yearly: 30,
          includes: "Starter",
          features: ["Projects without a limit", "5 people"],
          highlighted: true,
          action: () => <Button>Choose Team</Button>,
        },
      ]}
    />
  )
}
