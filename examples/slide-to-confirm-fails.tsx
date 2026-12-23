"use client"

import { toast } from "sonner"

import { SlideToConfirm } from "@/components/snug/slide-to-confirm"

export default function Example() {
  return (
    <SlideToConfirm
      doneText="Open"
      onDone={async () => {
        await new Promise((resolve) => setTimeout(resolve, 700))
        toast("The server didn't answer. Try again")
        throw new Error()
      }}
    >
      Slide to restart the server
    </SlideToConfirm>
  )
}
