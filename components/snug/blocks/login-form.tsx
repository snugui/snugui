"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { PasswordInput } from "@/components/snug/password-input"
import { TextField } from "@/components/snug/text-field"
import { explain, isEmail } from "@/components/snug/lib/explain"
import { cn } from "cn"

type LoginFormProps = {
  title?: string
  /** Throw an Error to say what is wrong. */
  onLogin: (login: { email: string; password: string }) => Promise<void>
  /** Gets the email that is already written, so nobody types it twice. */
  onForgot: (email: string) => void
  /** Other ways in, e.g. a Google button. */
  other?: React.ReactNode
  className?: string
}

/** Email and password. Forgetting it is one press, not a new page. */
export function LoginForm({
  title = "Welcome back",
  onLogin,
  onForgot,
  other,
  className,
}: LoginFormProps) {
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [tried, setTried] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [problem, setProblem] = React.useState<string>()
  const form = React.useRef<HTMLFormElement>(null)
  const wrongEmail = tried && !isEmail(email) ? "Write a full email" : undefined
  const wrongPassword =
    problem ?? (tried && !password ? "Your password is missing" : undefined)

  return (
    <form
      data-snug="login-form"
      ref={form}
      noValidate
      // Sent before the page is awake, nothing ends up in the address.
      method="post"
      className={cn("w-full max-w-sm", className)}
      onSubmit={async (event) => {
        event.preventDefault()
        setTried(true)
        setProblem(undefined)
        const focusFirst = () =>
          requestAnimationFrame(() =>
            form.current
              ?.querySelector<HTMLElement>("[aria-invalid=true]")
              ?.focus()
          )
        if (!isEmail(email) || !password) return focusFirst()
        setBusy(true)
        try {
          await onLogin({ email: email.trim(), password })
        } catch (error) {
          setProblem(explain(error))
          focusFirst()
        } finally {
          setBusy(false)
        }
      }}
    >
      <h2 className="mb-6 text-2xl font-medium tracking-[-0.03em]">{title}</h2>
      <div className="grid gap-2.5">
        <TextField
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          error={wrongEmail}
          onChange={(event) => setEmail(event.target.value)}
        />
        <PasswordInput
          label="Password"
          name="password"
          showStrength={false}
          value={password}
          error={wrongPassword}
          onValueChange={(next) => {
            setPassword(next)
            setProblem(undefined)
          }}
        />
      </div>
      <Button
        type="submit"
        size="lg"
        className="mt-4 w-full"
        loading={busy}
        loadingText="Opening"
      >
        Log in
      </Button>
      <Button
        type="button"
        variant="ghost"
        className="mt-2 w-full"
        onClick={() => onForgot(email.trim())}
      >
        I forgot my password
      </Button>
      {other && (
        <div className="mt-5 border-t border-foreground/7 pt-5">{other}</div>
      )}
    </form>
  )
}
