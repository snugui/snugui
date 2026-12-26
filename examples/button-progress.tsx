"use client"

import * as React from "react"
import { UploadIcon } from "lucide-react"

import { Button } from "@/components/snug/button"

export default function Example() {
  const [sent, setSent] = React.useState(0)
  const [state, setState] = React.useState<"idle" | "loading" | "done">("idle")
  const upload = async () => {
    setSent(0)
    setState("loading")
    // Your upload tells you how much has arrived.
    for (let next = 0; next < 100; next += 7) {
      setSent(next)
      await new Promise((resolve) => setTimeout(resolve, 200))
    }
    setSent(100)
    await new Promise((resolve) => setTimeout(resolve, 500))
    setState("done")
    setTimeout(() => setState("idle"), 1800)
  }
  return (
    <Button
      onClick={upload}
      loading={state === "loading"}
      loadingText="Uploading"
      progress={sent}
      done={state === "done"}
      doneText="Uploaded"
    >
      <UploadIcon /> Upload 12 photos
    </Button>
  )
}
