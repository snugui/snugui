"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { MaskedInput } from "@/components/snug/masked-input"

export default function Example() {
  const [key, setKey] = React.useState({ formatted: "", complete: false })
  const [done, setDone] = React.useState(false)
  return (
    <form
      className="grid w-full max-w-sm gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setDone(true)
      }}
    >
      <MaskedInput
        required
        label="License key"
        mask="*****-*****-*****-*****"
        defaultValue="7KQ2M9XD4T"
        onValueChange={(_, more) => {
          setKey(more)
          setDone(false)
        }}
      />
      <Button type="submit" done={done} disabled={!key.complete}>
        Activate
      </Button>
    </form>
  )
}
