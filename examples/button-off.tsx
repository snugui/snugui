"use client"

import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button disabled>Continue</Button>
      <Button variant="secondary" disabled>
        Preview
      </Button>
      <Button variant="ghost" disabled>
        Cancel
      </Button>
    </div>
  )
}
