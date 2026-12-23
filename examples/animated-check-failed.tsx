"use client"

import { AnimatedCheck } from "@/components/snug/animated-check"

export default function Example() {
  return (
    <div className="grid justify-items-center gap-4 text-center">
      <AnimatedCheck failed />
      <div>
        <p className="text-xl font-medium tracking-[-0.02em]">
          Your bank said no
        </p>
        <p className="mt-1 text-muted-foreground">
          Nothing was paid. Try another card.
        </p>
      </div>
    </div>
  )
}
