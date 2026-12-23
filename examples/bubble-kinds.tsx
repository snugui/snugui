"use client"

import { Bubble, BubbleContent } from "@/components/snug/bubble"

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Bubble variant="secondary">
        <BubbleContent>A message for you</BubbleContent>
      </Bubble>
      <Bubble className="ms-auto">
        <BubbleContent>Your answer</BubbleContent>
      </Bubble>
      <Bubble variant="outline">
        <BubbleContent>A note only your team sees</BubbleContent>
      </Bubble>
      <Bubble variant="destructive" className="ms-auto">
        <BubbleContent>This one didn&apos;t send</BubbleContent>
      </Bubble>
    </div>
  )
}
