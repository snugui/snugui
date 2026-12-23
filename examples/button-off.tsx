"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { TextField } from "@/components/snug/text-field"

export default function Example() {
  const [email, setEmail] = React.useState("")
  return (
    <div className="grid w-full max-w-sm gap-4">
      <TextField label="Email" value={email} onValueChange={setEmail} />
      <div className="flex justify-end gap-3">
        <Button variant="ghost" disabled>
          Back
        </Button>
        {/* Write why it is off, and people can read it on the button. */}
        <Button disabled={!email.includes("@") && "Add your email first"}>
          Continue
        </Button>
      </div>
    </div>
  )
}
