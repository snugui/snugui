"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { PasswordInput } from "@/components/snug/password-input"
import { TextField } from "@/components/snug/text-field"
import { explain, isEmail } from "@/components/snug/lib/explain"
import { judgePassword } from "@/components/snug/lib/password"
import { cn } from "cn"
import { Link } from "@/components/snug/link"

type SignupFormProps = {
  /** What people get, in one line. */
  promise: string
  onSignUp: (person: {
    name: string
    email: string
    password: string
  }) => Promise<void>
  termsUrl: string
  privacyUrl: string
  className?: string
}

/** Three fields and a promise. The button says what it will do. */
export function SignupForm({
  promise,
  onSignUp,
  termsUrl,
  privacyUrl,
  className,
}: SignupFormProps) {
  const [person, setPerson] = React.useState({
    name: "",
    email: "",
    password: "",
  })
  const [tried, setTried] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [taken, setTaken] = React.useState<string>()
  const form = React.useRef<HTMLFormElement>(null)
  const set = (part: Partial<typeof person>) =>
    setPerson((now) => ({ ...now, ...part }))
  const wrong = {
    name: person.name.trim() ? undefined : "What should we call you?",
    email: isEmail(person.email) ? undefined : "Write a full email",
    password:
      judgePassword(person.password).level >= 2
        ? undefined
        : "This one is easy to guess",
  }
  const link =
    "underline decoration-foreground/25 underline-offset-4 hover:text-foreground"

  return (
    <form
      data-snug="signup-form"
      ref={form}
      noValidate
      className={cn("w-full max-w-sm", className)}
      onSubmit={async (event) => {
        event.preventDefault()
        setTried(true)
        if (Object.values(wrong).some(Boolean)) {
          requestAnimationFrame(() =>
            form.current
              ?.querySelector<HTMLElement>("[aria-invalid=true]")
              ?.focus()
          )
          return
        }
        // What your server said last time doesn't stop another try.
        setTaken(undefined)
        setBusy(true)
        try {
          await onSignUp({ ...person, email: person.email.trim() })
        } catch (error) {
          setTaken(explain(error))
        } finally {
          setBusy(false)
        }
      }}
    >
      <h2 className="text-2xl font-medium tracking-[-0.03em]">
        Make an account
      </h2>
      <p className="mt-1.5 mb-6 text-pretty text-muted-foreground">{promise}</p>
      <div className="grid gap-2.5">
        <TextField
          label="Name"
          autoComplete="name"
          value={person.name}
          error={tried ? wrong.name : undefined}
          onChange={(event) => set({ name: event.target.value })}
        />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={person.email}
          error={taken ?? (tried ? wrong.email : undefined)}
          onChange={(event) => {
            set({ email: event.target.value })
            setTaken(undefined)
          }}
        />
        <PasswordInput
          label="Password"
          value={person.password}
          error={tried ? wrong.password : undefined}
          onValueChange={(password) => set({ password })}
        />
      </div>
      <Button
        type="submit"
        size="lg"
        className="mt-4 w-full"
        loading={busy}
        loadingText="Making your account"
      >
        Make my account
      </Button>
      <p className="mt-4 text-center text-[13px] leading-5 text-balance text-muted-foreground">
        By going on you agree to the{" "}
        <Link href={termsUrl} className={link}>
          terms
        </Link>{" "}
        and the{" "}
        <Link href={privacyUrl} className={link}>
          privacy rules
        </Link>
        .
      </p>
    </form>
  )
}
