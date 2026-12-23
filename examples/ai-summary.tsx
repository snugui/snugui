"use client"

import { toast } from "sonner"

import { AISummary } from "@/components/snug/blocks/ai-summary"

export default function Example() {
  return (
    <AISummary
      title="This week, in short"
      from="48 messages"
      onFeedback={(good) =>
        toast(good ? "Marked as helpful" : "Marked as wrong")
      }
      generate={async () => {
        // Ask your own AI here.
        await new Promise((resolve) => setTimeout(resolve, 1500))
        return {
          text: "People love the new inbox, but three teams can't find the old search.",
          points: [
            "Two of them already got a link to the guide",
            "Five people asked for a dark mode",
            "Emma needs an answer before Friday",
          ],
        }
      }}
    />
  )
}
