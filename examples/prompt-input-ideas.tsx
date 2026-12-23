"use client"

import { toast } from "sonner"

import { PromptInput } from "@/components/snug/prompt-input"

export default function Example() {
  return (
    <PromptInput
      className="w-full max-w-lg"
      placeholder="Ask about your data"
      ideas={[
        "Why did signups drop?",
        "Who might cancel soon?",
        "Write a weekly report",
      ]}
      onSend={(text) => toast(text)}
    />
  )
}
