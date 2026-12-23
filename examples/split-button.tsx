"use client"

import { toast } from "sonner"

import { SplitButton } from "@/components/snug/split-button"

export default function Example() {
  return (
    <SplitButton
      options={[
        {
          id: "send",
          label: "Publish now",
          description: "Everyone sees it right away",
          onRun: async () => {
            await new Promise((resolve) => setTimeout(resolve, 800))
            toast("It's live")
          },
        },
        {
          id: "later",
          label: "Publish tomorrow",
          description: "At 9 in the morning",
          onRun: () => {
            toast("Goes live tomorrow at 9")
          },
        },
        {
          id: "test",
          label: "Preview",
          description: "Only you can see it",
          onRun: () => {
            toast("The preview opens")
          },
        },
      ]}
    />
  )
}
