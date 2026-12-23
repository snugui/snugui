"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { OtpField } from "@/components/snug/otp-field"
import { PasswordInput } from "@/components/snug/password-input"
import { TextField } from "@/components/snug/text-field"
import { explain, isEmail } from "@/components/snug/lib/explain"
import { judgePassword } from "@/components/snug/lib/password"
import { cn } from "cn"

type ResetPasswordFormProps = {
  /** Already written on the page before. */
  email?: string
  onSend: (email: string) => Promise<void>
  onCheck: (email: string, code: string) => Promise<void>
  onSave: (password: string) => Promise<void>
  onDone: () => void
  className?: string
}

type StepperStep = "email" | "code" | "password" | "done"

const words: Record<StepperStep, [title: string, text: string]> = {
  email: ["Forgot your password?", "It happens. Where should we send a code?"],
  code: ["Check your email", "Write the six numbers we sent to"],
  password: ["Pick a new one", "Three words you can picture work well."],
  done: ["All set", "Your new password works right away, everywhere."],
}

/** From forgotten to back inside, in one place. */
export function ResetPasswordForm({
  email: given = "",
  onSend,
  onCheck,
  onSave,
  onDone,
  className,
}: ResetPasswordFormProps) {
  const [step, setStep] = React.useState<StepperStep>("email")
  const [email, setEmail] = React.useState(given)
  const [code, setCode] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [busy, setBusy] = React.useState(false)
  const [problem, setProblem] = React.useState<string>()
  const title = React.useRef<HTMLHeadingElement>(null)

  const run = async (work: () => Promise<void>, next: StepperStep) => {
    setBusy(true)
    setProblem(undefined)
    try {
      await work()
      setStep(next)
      requestAnimationFrame(() => title.current?.focus())
    } catch (error) {
      setProblem(explain(error))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form
      data-snug="reset-password-form"
      noValidate
      className={cn("w-full max-w-sm", className)}
      onSubmit={(event) => {
        event.preventDefault()
        if (step === "email") {
          if (!isEmail(email)) return setProblem("Write a full email")
          void run(() => onSend(email.trim()), "code")
        }
        if (step === "password") {
          if (judgePassword(password).level < 2)
            return setProblem("This one is easy to guess")
          void run(() => onSave(password), "done")
        }
      }}
    >
      <h2
        ref={title}
        tabIndex={-1}
        className="text-2xl font-medium tracking-[-0.03em] outline-none"
      >
        {words[step][0]}
      </h2>
      <p className="mt-1.5 mb-6 text-pretty text-muted-foreground">
        {words[step][1]}
        {step === "code" && (
          <span className="font-medium break-words text-foreground">
            {" "}
            {email}
          </span>
        )}
      </p>
      {step === "email" && (
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          error={problem}
          onChange={(event) => {
            setEmail(event.target.value)
            setProblem(undefined)
          }}
        />
      )}
      {step === "code" && (
        <OtpField
          autoFocus
          label="Code from your email"
          value={code}
          error={problem}
          disabled={busy}
          onValueChange={(next) => {
            setCode(next)
            setProblem(undefined)
          }}
          onComplete={(next) =>
            void run(() => onCheck(email, next), "password")
          }
          onResend={() => void onSend(email)}
        />
      )}
      {step === "password" && (
        <PasswordInput
          label="New password"
          value={password}
          error={problem}
          onValueChange={(next) => {
            setPassword(next)
            setProblem(undefined)
          }}
        />
      )}
      {(step === "email" || step === "password") && (
        <Button
          type="submit"
          size="lg"
          className="mt-3 w-full"
          loading={busy}
          loadingText={step === "email" ? "Sending" : "Saving"}
        >
          {step === "email" ? "Send me a code" : "Use this one"}
        </Button>
      )}
      {step === "done" && (
        <Button type="button" size="lg" className="w-full" onClick={onDone}>
          Go in
        </Button>
      )}
    </form>
  )
}
