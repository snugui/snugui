"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { ChipGroup } from "@/components/snug/chip-group"
import { TextareaField } from "@/components/snug/textarea-field"
import { TextField } from "@/components/snug/text-field"
import { explain, isEmail } from "@/components/snug/lib/explain"
import { cn } from "cn"

type ContactFormProps = {
  title: string
  /** How long an answer takes. Say what is true. */
  answers: string
  topics: string[]
  onSend: (message: {
    topic: string
    email: string
    text: string
  }) => Promise<void>
  className?: string
}

/** A contact form that says who answers and when. */
export function ContactForm({
  title,
  answers,
  topics,
  onSend,
  className,
}: ContactFormProps) {
  const [topic, setTopic] = React.useState<string[]>([])
  const [email, setEmail] = React.useState("")
  const [text, setText] = React.useState("")
  const [tried, setTried] = React.useState(false)
  const [state, setState] = React.useState<"write" | "busy" | "done">("write")
  const [problem, setProblem] = React.useState<string>()
  if (state === "done") {
    return (
      <div
        data-snug="contact-form"
        role="status"
        className={cn("w-full max-w-md", className)}
      >
        <h2 className="text-3xl font-medium tracking-[-0.04em]">Got it</h2>
        <p className="mt-3 text-lg leading-7 text-pretty text-muted-foreground">
          {answers} The answer goes to {email}.
        </p>
      </div>
    )
  }
  return (
    <form
      data-snug="contact-form"
      noValidate
      className={cn("w-full max-w-md", className)}
      onSubmit={async (event) => {
        event.preventDefault()
        setTried(true)
        if (!isEmail(email) || !text.trim()) return
        setState("busy")
        setProblem(undefined)
        try {
          await onSend({
            topic: topic[0] ?? "",
            email: email.trim(),
            text: text.trim(),
          })
          setState("done")
        } catch (error) {
          setProblem(explain(error))
          setState("write")
        }
      }}
    >
      <h2 className="text-3xl font-medium tracking-[-0.04em]">{title}</h2>
      <p className="mt-2 mb-7 text-muted-foreground">{answers}</p>
      <ChipGroup
        label="What is it about?"
        options={topics}
        value={topic}
        // One topic is enough, so the newest one wins.
        onValueChange={(next) => setTopic(next.slice(-1))}
      />
      <div className="mt-6 grid gap-2.5">
        <TextField
          label="Your email"
          type="email"
          autoComplete="email"
          value={email}
          error={tried && !isEmail(email) ? "Write a full email" : undefined}
          onChange={(event) => setEmail(event.target.value)}
        />
        <TextareaField
          label="Your message"
          rows={4}
          value={text}
          error={tried && !text.trim() ? "What do you want to say?" : undefined}
          onValueChange={setText}
        />
      </div>
      {problem && (
        <p role="alert" className="mt-4 text-sm text-negative">
          {problem}
        </p>
      )}
      <Button
        type="submit"
        size="lg"
        className="mt-4 w-full"
        loading={state === "busy"}
        loadingText="Sending"
      >
        Send
      </Button>
    </form>
  )
}
