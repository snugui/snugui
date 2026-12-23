"use client"

import { CurrentPlan } from "@/components/snug/blocks/current-plan"
import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <CurrentPlan
      className="w-full max-w-lg"
      canceled
      plan="Team"
      price="$30"
      renewsOn="July 31"
      usage={[{ name: "People", used: 5, max: 5 }]}
      actions={<Button>Keep it</Button>}
    />
  )
}
