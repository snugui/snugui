"use client"

import { HeroText } from "@/components/snug/blocks/hero-text"
import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <HeroText
      title="Support that answers itself"
      text="An assistant that knows your docs, asks before it acts and learns from every reply."
      action={
        <>
          <Button size="lg">Start free</Button>
          <Button size="lg" variant="ghost">
            Read the docs
          </Button>
        </>
      }
      description={
        <>
          Free for 3 people
          <br />
          No card needed
        </>
      }
    />
  )
}
