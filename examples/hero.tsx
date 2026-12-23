"use client"

import { Button } from "@/components/snug/button"
import { Hero } from "@/components/snug/site-parts"

export default function Example() {
  return (
    <Hero
      className="w-full pt-0! pb-4"
      title="Answer every customer before lunch"
      text="Email, chat and an assistant in one calm place."
      actions={
        <>
          <Button size="lg">Start free</Button>
          <Button size="lg" variant="ghost">
            Look inside
          </Button>
        </>
      }
    />
  )
}
