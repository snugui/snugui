"use client"

import { CtaBanner } from "@/components/snug/blocks/cta-banner"
import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <CtaBanner
      title="Ready in five minutes"
      text="No card needed, and you can bring your old data with you."
      action={
        <Button size="lg" variant="secondary">
          Start free
        </Button>
      }
    />
  )
}
