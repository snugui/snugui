"use client"

import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Button size="lg">Start free trial</Button>
      <Button size="lg" variant="ghost">
        Talk to sales
      </Button>
    </div>
  )
}
