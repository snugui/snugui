"use client"

import { toast } from "sonner"

import { CookieBanner } from "@/components/snug/cookie-banner"

export default function Example() {
  return (
    <CookieBanner
      text="We'd like to count visits, so we know what to make better."
      policy="#privacy"
      categories={[
        {
          name: "count",
          label: "Counting visits",
          enabledDescription: "We see which pages are read",
          disabledDescription: "We don't see your visit",
        },
      ]}
      onChoose={(allowed) =>
        toast(allowed.length ? "Thank you" : "Nothing is counted")
      }
    />
  )
}
