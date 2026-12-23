"use client"

import * as React from "react"
import { RotateCwIcon, ThumbsDownIcon, ThumbsUpIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { Card } from "@/components/snug/card"
import { Skeleton } from "@/components/snug/skeleton"
import { explain } from "@/components/snug/lib/explain"
import { cn } from "cn"

type AISummaryProps = {
  title: string
  /** Asks your AI. Runs again when someone wants another try. */
  generate: () => Promise<{ text: string; points: string[] }>
  /** What it was made from, so people can judge it. */
  from: string
  onFeedback: (good: boolean) => void
  className?: string
}

/** The short version of something long. It says what it read, and can be wrong. */
export function AISummary({
  title,
  generate,
  from,
  onFeedback,
  className,
}: AISummaryProps) {
  const [said, setSaid] = React.useState<{ text: string; points: string[] }>()
  const [problem, setProblem] = React.useState<string>()
  const [good, setGood] = React.useState<boolean>()
  const [round, setRound] = React.useState(0)
  const ask = React.useEffectEvent(generate)

  React.useEffect(() => {
    let current = true
    ask()
      .then((next) => current && setSaid(next))
      .catch((error) => current && setProblem(explain(error)))
    return () => {
      current = false
    }
  }, [round])

  const again = () => {
    setSaid(undefined)
    setProblem(undefined)
    setGood(undefined)
    setRound((now) => now + 1)
  }

  return (
    <Card className={cn("w-full max-w-lg gap-0 px-5 py-5", className)}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-muted-foreground">{title}</h2>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label="Write it again"
          disabled={!said && !problem}
          onClick={again}
        >
          <RotateCwIcon />
        </Button>
      </div>
      <div
        aria-live="polite"
        aria-busy={!said && !problem}
        className="min-h-40"
      >
        {problem ? (
          <p className="mt-3 text-negative">
            {problem}{" "}
            <button
              type="button"
              onClick={again}
              className="font-medium underline underline-offset-4"
            >
              Try again
            </button>
          </p>
        ) : !said ? (
          <div className="mt-3 grid gap-3">
            <span className="sr-only">Reading</span>
            <Skeleton className="h-5 w-11/12" />
            <Skeleton className="h-5 w-3/5" />
            <Skeleton className="mt-3 h-3.5 w-4/5" />
            <Skeleton className="h-3.5 w-2/3" />
          </div>
        ) : (
          <div className="animate-in duration-300 fade-in-0 motion-reduce:animate-none">
            <p className="mt-2 text-xl leading-[1.35] font-medium tracking-[-0.02em] text-pretty">
              {said.text}
            </p>
            <ul className="mt-4 grid gap-2 text-[15px] leading-6">
              {said.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-2.5 size-1 shrink-0 rounded-full bg-foreground/40"
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="mt-5 flex items-center justify-between gap-4 border-t border-foreground/7 pt-3 text-[13px] text-muted-foreground">
        <span className="text-pretty">
          {good === undefined
            ? `Written by AI from ${from}. It can be wrong`
            : good
              ? "Thank you"
              : "Thank you. We'll look at it"}
        </span>
        <span className="flex shrink-0">
          {[true, false].map((up) => (
            <Button
              key={String(up)}
              variant="ghost"
              size="icon-sm"
              aria-label={up ? "This helped" : "This is wrong"}
              aria-pressed={good === up}
              disabled={!said}
              className={cn(
                good === up && "text-foreground [&_svg]:fill-current"
              )}
              onClick={() => {
                setGood(up)
                onFeedback(up)
              }}
            >
              {up ? <ThumbsUpIcon /> : <ThumbsDownIcon />}
            </Button>
          ))}
        </span>
      </div>
    </Card>
  )
}
