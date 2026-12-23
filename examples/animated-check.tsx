"use client"

import { AnimatedCheck } from "@/components/snug/animated-check"

export default function Example() {
  return (
    <div className="grid justify-items-center gap-4 text-center">
      <AnimatedCheck />
      <div>
        <p className="text-xl font-medium tracking-[-0.02em]">
          Thank you, Emma
        </p>
        <p className="mt-1 text-muted-foreground">Your workspace is ready.</p>
      </div>
    </div>
  )
}
