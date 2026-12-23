"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { explain, isEmail } from "@/components/snug/lib/explain"
import { OtpField } from "@/components/snug/otp-field"
import { TextField } from "@/components/snug/text-field"

type SignInProps = {
  name: string
  /** Send a code to this address. Throw an Error to explain a problem. */
  onSendCode: (email: string) => Promise<void>
  /** Check the code. Throw an Error when it is wrong. */
  onCheckCode: (email: string, code: string) => Promise<void>
  /** Small words under the form, like the link to your terms. */
  note?: React.ReactNode
  /** Shows people what is waiting inside. Hidden on small screens. */
  children?: React.ReactNode
}

/** No password to remember: an address, then a code, in the same place. */
export function SignIn({
  name,
  onSendCode,
  onCheckCode,
  note,
  children,
}: SignInProps) {
  const [email, setEmail] = React.useState("")
  const [sent, setSent] = React.useState(false)
  const [code, setCode] = React.useState("")
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState<string>()

  const run = async (work: () => Promise<void>) => {
    setBusy(true)
    setError(undefined)
    try {
      await work()
    } catch (problem) {
      setError(explain(problem))
    } finally {
      setBusy(false)
    }
  }
  const send = () =>
    run(async () => {
      if (!isEmail(email)) {
        throw new Error("Write a full email, like you@home.com")
      }
      await onSendCode(email)
      setSent(true)
    })

  return (
    <div data-snug="sign-in" className="grid min-h-svh lg:grid-cols-2">
      <main className="flex flex-col px-6 py-6 sm:px-10">
        <div className="text-lg font-semibold tracking-[-0.02em]">{name}</div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-16">
          <h1 className="text-3xl font-medium tracking-[-0.03em]">
            {sent ? "Check your email" : "Good to see you"}
          </h1>
          <p className="mt-2 mb-8 text-[15px] leading-6 text-pretty text-muted-foreground">
            {sent ? (
              <>
                We sent a code to{" "}
                <span className="font-medium break-words text-foreground">
                  {email}
                </span>
              </>
            ) : (
              "New here or coming back, it starts with your email."
            )}
          </p>
          {sent ? (
            <>
              <OtpField
                autoFocus
                label="Code from your email"
                value={code}
                error={error}
                disabled={busy}
                onValueChange={(next) => {
                  setCode(next)
                  setError(undefined)
                }}
                onComplete={(next) =>
                  run(async () => {
                    try {
                      await onCheckCode(email, next)
                    } catch (error) {
                      // A wrong code makes room for the next try.
                      setCode("")
                      throw error
                    }
                  })
                }
                onResend={() => run(() => onSendCode(email))}
              />
              <Button
                variant="ghost"
                className="-ms-4 mt-6 self-start"
                onClick={() => {
                  setSent(false)
                  setCode("")
                  setError(undefined)
                }}
              >
                Use another email
              </Button>
            </>
          ) : (
            <form
              noValidate
              onSubmit={(event) => {
                event.preventDefault()
                void send()
              }}
            >
              <TextField
                label="Email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@home.com"
                value={email}
                error={error}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setError(undefined)
                }}
              />
              <Button
                type="submit"
                size="lg"
                loading={busy}
                loadingText="Sending your code"
                className="mt-3 w-full"
              >
                Continue
              </Button>
            </form>
          )}
          {note && (
            <div className="mt-6 text-sm leading-6 text-pretty text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-3">
              {note}
            </div>
          )}
        </div>
      </main>
      {children && (
        <aside
          aria-hidden
          inert
          className="hidden items-center justify-center overflow-hidden border-s border-foreground/7 p-10 lg:flex"
        >
          {children}
        </aside>
      )}
    </div>
  )
}
