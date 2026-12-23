"use client"

import { toast } from "sonner"

import { ResetPasswordForm } from "@/components/snug/blocks/reset-password-form"

const wait = () => new Promise<void>((resolve) => setTimeout(resolve, 700))

export default function Example() {
  return (
    <ResetPasswordForm
      email="maya@example.com"
      onSend={wait}
      onCheck={async (_, code) => {
        await wait()
        // Any other code works here.
        if (code === "000000") throw new Error("That code isn't right")
      }}
      onSave={wait}
      onDone={() => toast("You're in")}
    />
  )
}
