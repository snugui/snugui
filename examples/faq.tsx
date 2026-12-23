"use client"

import { FAQ } from "@/components/snug/blocks/faq"

export default function Example() {
  return (
    <FAQ
      className="max-w-4xl"
      title="Before you ask"
      contact={
        <>
          Something else?{" "}
          <a
            href="#write"
            className="text-foreground underline underline-offset-4"
          >
            Write to us
          </a>
        </>
      }
      questions={[
        {
          question: "Is there a free plan?",
          answer: "Yes, for up to 3 people, for as long as you like.",
        },
        {
          question: "Can I cancel at any time?",
          answer:
            "Yes, with one press. You keep access until the end of the month.",
        },
        {
          question: "Do you train AI on our data?",
          answer: "No. Your data is only used to answer you.",
        },
        {
          question: "Where is our data stored?",
          answer: "In the EU or the US. You pick when you sign up.",
        },
        {
          question: "Can I bring my data from another tool?",
          answer: "Yes, from a CSV file or with our API.",
        },
        {
          question: "Do you support single sign-on?",
          answer: "Yes, on the Team plan, with SAML and Google.",
        },
        {
          question: "Do you have a discount for nonprofits?",
          answer: "Yes, half off. Write to us and we set it up.",
        },
      ]}
    />
  )
}
