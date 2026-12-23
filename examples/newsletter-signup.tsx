"use client"

import { NewsletterSignup } from "@/components/snug/blocks/newsletter-signup"

export default function Example() {
  return (
    <NewsletterSignup
      className="max-w-4xl"
      title="One email a month"
      text="What we made, what broke, and what we learned. It takes two minutes to read, and you can leave with one press."
      onSubscribe={() => new Promise((resolve) => setTimeout(resolve, 900))}
    />
  )
}
