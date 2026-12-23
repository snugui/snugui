"use client"

import { toast } from "sonner"

import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <Button
      variant="secondary"
      onClick={() =>
        toast.promise(new Promise((resolve) => setTimeout(resolve, 1500)), {
          loading: "Sending",
          success: "Sent to Emma",
          error: "It didn't send",
        })
      }
    >
      Send
    </Button>
  )
}
