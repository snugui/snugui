"use client"

import { toast } from "sonner"

import { HeroSplit } from "@/components/snug/blocks/hero-split"
import { Button } from "@/components/snug/button"
import { TimePicker } from "@/components/snug/time-picker"

export default function Example() {
  return (
    <HeroSplit
      title="See it with your own data"
      text="30 minutes with someone who builds it. Bring your hardest question."
      action={
        <Button size="lg" variant="ghost">
          Try it alone first
        </Button>
      }
      image={
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/demo/analytics.svg" alt="A chart of active users" />
      }
      over={
        <div className="grid gap-2 rounded-3xl bg-card p-3">
          <TimePicker label="When?" presets={["10:00", "15:00"]} />
          <Button size="lg" onClick={() => toast("You're booked")}>
            Book a demo
          </Button>
        </div>
      }
    />
  )
}
