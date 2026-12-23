"use client"

import * as React from "react"

import { Banner } from "@/components/snug/banner"
import { Button } from "@/components/snug/button"

export default function Example() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="w-full overflow-hidden rounded-2xl">
      {open ? (
        <Banner
          onClose={() => setOpen(false)}
          action={<a href="#changelog">See what changed</a>}
        >
          Orbit 3 is here, with agents that ask first.
        </Banner>
      ) : (
        <Button
          variant="secondary"
          size="sm"
          className="mx-auto flex"
          onClick={() => setOpen(true)}
        >
          Show it again
        </Button>
      )}
    </div>
  )
}
