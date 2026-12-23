"use client"

import { FeedbackWidget } from "@/components/snug/blocks/feedback-widget"

export default function Example() {
  return (
    <FeedbackWidget
      question="How was your first week?"
      onSend={() => new Promise((resolve) => setTimeout(resolve, 800))}
    />
  )
}
