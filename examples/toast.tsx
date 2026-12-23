"use client"

import { toast } from "sonner"

import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button
        variant="secondary"
        onClick={() =>
          toast("Invoice sent to Nina", {
            action: { label: "Undo", onClick: () => toast("Taken back") },
          })
        }
      >
        Show a message
      </Button>
      <Button
        variant="secondary"
        onClick={() =>
          toast.error("Couldn't send the invoice", {
            description: "Check the address and try again.",
          })
        }
      >
        Show a problem
      </Button>
    </div>
  )
}
