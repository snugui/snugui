"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"

export default function Example() {
  const [state, setState] = React.useState<"idle" | "loading" | "done">("idle")
  const save = async () => {
    setState("loading")
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setState("done")
    setTimeout(() => setState("idle"), 1800)
  }
  return (
    <Button
      onClick={save}
      loading={state === "loading"}
      loadingText="Saving"
      done={state === "done"}
      doneText="Saved"
    >
      Save changes
    </Button>
  )
}
