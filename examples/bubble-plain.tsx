"use client"

import { Bubble, BubbleContent } from "@/components/snug/bubble"

export default function Example() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <Bubble variant="secondary" className="ms-auto">
        <BubbleContent>Which plan grows fastest?</BubbleContent>
      </Bubble>
      <Bubble variant="ghost">
        <BubbleContent>
          Pro, with 128 new teams. Starter is second with 41, but it only came
          out in May.
        </BubbleContent>
      </Bubble>
    </div>
  )
}
