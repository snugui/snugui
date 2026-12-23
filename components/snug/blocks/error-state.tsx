"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { CopyButton } from "@/components/snug/copy-button"
import { cn } from "cn"

type ErrorStateProps = {
  /** What didn't work, in words people use. */
  title: string
  text?: string
  onRetry: () => Promise<void> | void
  /** For the people who help. Never the first thing you see. */
  details?: string
  className?: string
}

/** A part of the page broke. The rest works, and you can try again. */
export function ErrorState({
  title,
  text = "The rest of the page still works. Nothing you wrote is gone.",
  onRetry,
  details,
  className,
}: ErrorStateProps) {
  const [busy, setBusy] = React.useState(false)
  const [tries, setTries] = React.useState(0)
  return (
    <div
      data-snug="error-state"
      role="alert"
      className={cn(
        "rounded-3xl bg-foreground/4 px-6 py-8 text-center text-sm",
        className
      )}
    >
      <h2 className="text-lg font-medium tracking-[-0.02em] text-balance">
        {title}
      </h2>
      <p className="mx-auto mt-1 max-w-sm leading-6 text-pretty text-muted-foreground">
        {tries > 1
          ? "Still no luck. Give it a few minutes, or send us the details."
          : text}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-1.5">
        <Button
          variant="secondary"
          loading={busy}
          onClick={async () => {
            setBusy(true)
            try {
              await onRetry()
            } catch {
              // It says so itself after the second time.
            } finally {
              setTries((now) => now + 1)
              setBusy(false)
            }
          }}
        >
          Try again
        </Button>
        {details && (
          <CopyButton text={details} size="default">
            Copy details
          </CopyButton>
        )}
      </div>
    </div>
  )
}
