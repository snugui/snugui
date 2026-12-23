import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/snug/accordion"
import { PricingCards, type PricingPlan } from "@/components/snug/pricing-cards"

type PricingProps = {
  title: string
  description: string
  plans: PricingPlan[]
  questions: { question: string; answer: string }[]
}

/** The prices, then the questions people have right before they pay. */
export function Pricing({
  title,
  description,
  plans,
  questions,
}: PricingProps) {
  return (
    <main
      data-snug="pricing"
      className="mx-auto w-full max-w-5xl px-6 py-16 md:py-24"
    >
      <div className="mx-auto mb-12 max-w-xl text-center">
        <h1 className="text-4xl font-medium tracking-[-0.04em] text-balance md:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-lg leading-7 text-pretty text-muted-foreground">
          {description}
        </p>
      </div>
      <PricingCards plans={plans} />
      <section
        id="questions"
        className="mt-24 grid gap-x-16 gap-y-6 md:grid-cols-[14rem_1fr]"
      >
        <h2 className="text-2xl font-medium tracking-[-0.025em] text-balance">
          Before you decide
        </h2>
        <Accordion>
          {questions.map((question) => (
            <AccordionItem key={question.question} value={question.question}>
              <AccordionTrigger>{question.question}</AccordionTrigger>
              <AccordionContent>{question.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </main>
  )
}
