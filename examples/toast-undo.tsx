"use client"

import { toast } from "sonner"

import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <Button
      variant="secondary"
      onClick={() =>
        toast("Project archived", {
          action: { label: "Undo", onClick: () => toast("It's back") },
        })
      }
    >
      Archive
    </Button>
  )
}
