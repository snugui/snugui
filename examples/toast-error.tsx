"use client"

import { toast } from "sonner"

import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <Button
      variant="secondary"
      onClick={() =>
        toast.error("It didn't send", {
          description: "You're offline. We try again when you're back.",
        })
      }
    >
      Send while offline
    </Button>
  )
}
