"use client"

import * as React from "react"
import { Building2Icon, KeyRoundIcon } from "lucide-react"
import { toast } from "sonner"

import { LoginForm } from "@/components/snug/blocks/login-form"
import { Button } from "@/components/snug/button"
import { TextField } from "@/components/snug/text-field"
import { explain, isEmail } from "@/components/snug/lib/explain"

const wait = (time: number) =>
  new Promise((resolve) => setTimeout(resolve, time))

// The icons stand in one line at the start, whatever the words beside them.
const atStart = "absolute inset-y-0 start-3.5 my-auto"

// Drawn here, as the icon set has no logos. Put the real one in its place.
function GoogleMark() {
  return (
    <svg
      aria-hidden
      className={atStart}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 12h8a8 8 0 1 1-2.34-5.66" />
    </svg>
  )
}

/** Three more ways in. They go in the `other` place of the form. */
function OtherWays() {
  const [busy, setBusy] = React.useState<"google" | "passkey" | "work">()
  // Single sign-on has to know the company first, so it asks for an email.
  const [asking, setAsking] = React.useState<boolean>()
  const [email, setEmail] = React.useState("")
  const [problem, setProblem] = React.useState<string>()

  const go = async (way: typeof busy, work: () => Promise<void>) => {
    if (busy) return
    setBusy(way)
    setProblem(undefined)
    try {
      await work()
    } catch (error) {
      setProblem(explain(error))
    } finally {
      setBusy(undefined)
    }
  }
  const findCompany = () =>
    go("work", async () => {
      if (!isEmail(email)) throw new Error("Write your full work email")
      // Ask your server where this company logs in.
      await wait(800)
      const company = email.trim().split("@")[1]
      if (company !== "orbit.example")
        throw new Error(`${company} has no single sign-on. Try orbit.example`)
      toast("Orbit logs in with Okta. You would go there now")
    })

  return asking ? (
    <div key="work" className="grid gap-2">
      <TextField
        autoFocus
        label="Work email"
        type="email"
        autoComplete="email"
        placeholder="you@company.com"
        value={email}
        error={problem}
        onValueChange={(next) => {
          setEmail(next)
          setProblem(undefined)
        }}
        // It sits inside the form above, and Enter would send that one.
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.nativeEvent.isComposing) return
          event.preventDefault()
          void findCompany()
        }}
      />
      <Button
        variant="secondary"
        className="w-full"
        loading={busy === "work"}
        loadingText="Finding your company"
        onClick={findCompany}
      >
        Continue with single sign-on
      </Button>
      <Button
        variant="ghost"
        className="w-full"
        onClick={() => {
          setAsking(false)
          setProblem(undefined)
        }}
      >
        Other ways to log in
      </Button>
    </div>
  ) : (
    <div key="ways" className="grid gap-2">
      <Button
        variant="secondary"
        className="relative w-full"
        loading={busy === "google"}
        loadingText="Opening Google"
        disabled={!!busy}
        onClick={() =>
          go("google", async () => {
            // Send people to Google here.
            await wait(700)
            toast("Google would open now")
          })
        }
      >
        <GoogleMark /> Continue with Google
      </Button>
      <Button
        variant="secondary"
        className="relative w-full"
        loading={busy === "passkey"}
        loadingText="Waiting for your device"
        disabled={!!busy}
        onClick={() =>
          go("passkey", async () => {
            // This is where navigator.credentials.get() goes.
            await wait(900)
            toast("You're in, without a password")
          })
        }
      >
        <KeyRoundIcon className={atStart} /> Use a passkey
      </Button>
      <Button
        // Coming back puts the focus where it was.
        autoFocus={asking === false}
        variant="secondary"
        className="relative w-full"
        disabled={!!busy}
        onClick={() => setAsking(true)}
      >
        <Building2Icon className={atStart} /> Single sign-on
      </Button>
    </div>
  )
}

export default function Example() {
  return (
    <LoginForm
      onLogin={async ({ password }) => {
        await wait(900)
        if (password !== "mango-river")
          throw new Error("That isn't it. Try “mango-river”")
        toast("You're in")
      }}
      onForgot={(email) => toast(`A code would go to ${email || "you"}`)}
      other={<OtherWays />}
    />
  )
}
