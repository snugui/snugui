"use client"

import { toast } from "sonner"

import { CookieBanner } from "@/components/snug/cookie-banner"

export default function Example() {
  return (
    <CookieBanner
      text="We'd like to count visits, and remember what you looked at."
      policy="#privacy"
      categories={[
        {
          name: "count",
          label: "Counting visits",
          enabledDescription: "We see which pages are read",
          disabledDescription: "We don't see your visit",
        },
        {
          name: "remember",
          label: "What you looked at",
          enabledDescription: "You find it again next time",
          disabledDescription: "Every visit starts fresh",
        },
      ]}
      onChoose={(allowed) =>
        toast(allowed.length ? "Thank you" : "Nothing is kept")
      }
    />
  )
}
