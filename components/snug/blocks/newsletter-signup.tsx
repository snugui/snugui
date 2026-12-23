"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { TextField } from "@/components/snug/text-field"
import { explain, isEmail } from "@/components/snug/lib/explain"
import { cn } from "cn"

type NewsletterSignupProps = {
  title: string
  /** What comes, and how often. Be exact. */
  text: string
  onSubscribe: (email: string) => Promise<void>
  className?: string
}

/** A newsletter that says what comes and how often. */
export function NewsletterSignup({
  title,
  text,
  onSubscribe,
  className,
}: NewsletterSignupProps) {
  const [email, setEmail] = React.useState("")
  const [state, setState] = React.useState<"ask" | "busy" | "done">("ask")
  const [problem, setProblem] = React.useState<string>()
  return (
    <section
      data-snug="newsletter-signup"
      className={cn(
        "grid w-full items-center gap-x-16 gap-y-7 md:grid-cols-2",
        className
      )}
    >
      <div>
        <h2 className="text-3xl leading-[1.1] font-medium tracking-[-0.04em] text-balance">
          {title}
        </h2>
        <p className="mt-3 leading-7 text-pretty text-muted-foreground">
          {text}
        </p>
      </div>
      {state === "done" ? (
        <p role="status" className="text-lg leading-7 text-pretty">
          Almost there. Press the link we sent to{" "}
          <span className="font-medium break-words">{email}</span>, and
          you&apos;re in.
        </p>
      ) : (
        <form
          noValidate
          className="flex flex-col gap-2.5 sm:flex-row sm:items-start"
          onSubmit={async (event) => {
            event.preventDefault()
            if (!isEmail(email)) return setProblem("Write a full email")
            setState("busy")
            try {
              await onSubscribe(email.trim())
              setState("done")
            } catch (error) {
              setProblem(explain(error))
              setState("ask")
            }
          }}
        >
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@home.com"
            value={email}
            error={problem}
            className="flex-1"
            onChange={(event) => {
              setEmail(event.target.value)
              setProblem(undefined)
            }}
          />
          <Button
            type="submit"
            size="lg"
            className="sm:h-18 sm:rounded-[18px] sm:px-6"
            loading={state === "busy"}
          >
            Count me in
          </Button>
        </form>
      )}
    </section>
  )
}
