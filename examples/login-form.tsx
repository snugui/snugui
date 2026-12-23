"use client"

import { toast } from "sonner"

import { LoginForm } from "@/components/snug/blocks/login-form"

export default function Example() {
  return (
    <LoginForm
      onLogin={async ({ password }) => {
        await new Promise((resolve) => setTimeout(resolve, 900))
        if (password !== "mango-river") {
          throw new Error("That isn't it. Try “mango-river”")
        }
        toast("You're in")
      }}
      onForgot={(email) => toast(`A code would go to ${email || "you"}`)}
    />
  )
}
