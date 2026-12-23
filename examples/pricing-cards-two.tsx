"use client"

import { Button } from "@/components/snug/button"
import { PricingCards } from "@/components/snug/pricing-cards"

export default function Example() {
  return (
    <PricingCards
      className="w-full max-w-3xl"
      plans={[
        {
          name: "Free",
          description: "To try it",
          monthly: 0,
          yearly: 0,
          features: ["3 projects", "1 person"],
          action: () => (
            <Button variant="secondary" className="w-full">
              Start
            </Button>
          ),
        },
        {
          name: "Pro",
          description: "For a real team",
          monthly: 12,
          yearly: 120,
          highlighted: true,
          includes: "All of Free, and",
          features: ["No limit", "5 people", "Your own address"],
          action: (billing) => (
            <Button className="w-full">
              Pay by the {billing === "monthly" ? "month" : "year"}
            </Button>
          ),
        },
      ]}
    />
  )
}
