"use client"

import { SlideToConfirm } from "@/components/snug/slide-to-confirm"

export default function Example() {
  return (
    <SlideToConfirm
      doneText="Paid"
      onDone={() => new Promise((resolve) => setTimeout(resolve, 900))}
    >
      Slide to pay $86
    </SlideToConfirm>
  )
}
