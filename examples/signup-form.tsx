"use client"

import { toast } from "sonner"

import { SignupForm } from "@/components/snug/blocks/signup-form"

export default function Example() {
  return (
    <SignupForm
      promise="Free for 3 people, for as long as you like."
      termsUrl="#terms"
      privacyUrl="#privacy"
      onSignUp={async ({ name, email }) => {
        await new Promise((resolve) => setTimeout(resolve, 900))
        if (email === "maya@example.com") {
          throw new Error("You already have an account")
        }
        toast(`Hello ${name}`)
      }}
    />
  )
}
