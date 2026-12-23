"use client"

import { toast } from "sonner"

import { PromptInput } from "@/components/snug/prompt-input"

export default function Example() {
  return (
    <PromptInput
      className="w-full max-w-lg"
      busy
      placeholder="Ask about your data"
      onSend={() => {}}
      onStop={() => toast("Stopped")}
    />
  )
}
