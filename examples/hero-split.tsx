"use client"

import { HeroSplit } from "@/components/snug/blocks/hero-split"
import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <HeroSplit
      title="Answer every customer in minutes"
      text="Orbit reads the question, looks it up in your docs and drafts the reply. You stay in charge."
      action={
        <>
          <Button size="lg">Start free</Button>
          <Button size="lg" variant="ghost">
            Watch a demo
          </Button>
        </>
      }
      image={
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/demo/chat.svg" alt="A chat with the assistant" />
      }
      over={
        <div className="flex items-center justify-between gap-4 rounded-2xl bg-card/95 px-5 py-3.5 text-sm">
          <span>
            <span className="block font-medium">Answered by Orbit</span>
            <span className="text-muted-foreground">While you were asleep</span>
          </span>
          <span className="text-base font-medium">214</span>
        </div>
      }
    />
  )
}
