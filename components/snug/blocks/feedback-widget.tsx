"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { Card } from "@/components/snug/card"
import { TextareaField } from "@/components/snug/textarea-field"
import { StarRating } from "@/components/snug/star-rating"
import { explain } from "@/components/snug/lib/explain"
import { cn } from "cn"

type FeedbackWidgetProps = {
  question: string
  onSend: (stars: number, words: string) => Promise<void>
  className?: string
}

/** One press is enough. The next question depends on the answer. */
export function FeedbackWidget({
  question,
  onSend,
  className,
}: FeedbackWidgetProps) {
  const [stars, setStars] = React.useState(0)
  const [words, setWords] = React.useState("")
  const [state, setState] = React.useState<"ask" | "busy" | "done">("ask")
  const [problem, setProblem] = React.useState<string>()
  if (state === "done") {
    return (
      <Card className={cn("w-full max-w-sm px-5", className)}>
        <p role="status" className="text-base text-pretty">
          {stars <= 2
            ? "Thank you for being honest. A person will read this today."
            : "Thank you. It goes straight to the people who made it."}
        </p>
      </Card>
    )
  }
  return (
    <Card className={cn("w-full max-w-sm gap-0 px-5 py-5", className)}>
      <StarRating label={question} value={stars} onValueChange={setStars} />
      {stars > 0 && (
        <div className="mt-4 animate-in duration-300 fade-in-0 slide-in-from-bottom-2 motion-reduce:animate-none">
          <TextareaField
            label={
              stars <= 2
                ? "What went wrong?"
                : stars <= 4
                  ? "What would make it better?"
                  : "What did you like most?"
            }
            placeholder="You can leave this empty"
            value={words}
            error={problem}
            onValueChange={setWords}
          />
          <Button
            className="mt-3 w-full"
            size="lg"
            loading={state === "busy"}
            loadingText="Sending"
            onClick={async () => {
              setState("busy")
              setProblem(undefined)
              try {
                await onSend(stars, words.trim())
                setState("done")
              } catch (error) {
                setProblem(explain(error))
                setState("ask")
              }
            }}
          >
            Send
          </Button>
        </div>
      )}
    </Card>
  )
}
