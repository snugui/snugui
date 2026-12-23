"use client"

import { CurrentPlan } from "@/components/snug/blocks/current-plan"
import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <CurrentPlan
      className="w-full max-w-lg"
      plan="Team"
      price="$30"
      renewsOn="July 1"
      card={{ brand: "Visa", last4: "4242", href: "#card" }}
      usage={[
        { name: "Requests this month", used: 34_200, max: 100_000 },
        { name: "People", used: 5, max: 5 },
        { name: "Projects", used: 86 },
      ]}
      actions={
        <>
          <Button variant="secondary">Change plan</Button>
          <Button variant="ghost">Cancel</Button>
        </>
      }
    />
  )
}
