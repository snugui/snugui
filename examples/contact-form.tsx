"use client"

import { ContactForm } from "@/components/snug/blocks/contact-form"

export default function Example() {
  return (
    <ContactForm
      title="Write to us"
      answers="A real person answers within a day."
      topics={["Support", "Sales", "Partnership"]}
      onSend={() => new Promise((resolve) => setTimeout(resolve, 900))}
    />
  )
}
