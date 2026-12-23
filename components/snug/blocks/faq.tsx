"use client"

import * as React from "react"
import { SearchIcon } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/snug/accordion"
import { cn } from "cn"

type FAQProps = {
  title: string
  questions: { question: string; answer: string }[]
  /** For what isn't here. */
  contact?: React.ReactNode
  className?: string
}

/** Questions and answers. With more than six of them, there is a search. */
export function FAQ({ title, questions, contact, className }: FAQProps) {
  const [words, setWords] = React.useState("")
  const wanted = words.trim().toLowerCase().split(/\s+/)
  const found = questions.filter((question) => {
    const text = `${question.question} ${question.answer}`.toLowerCase()
    return wanted.every((word) => text.includes(word))
  })
  return (
    <section
      data-snug="faq"
      className={cn(
        "grid w-full gap-x-16 gap-y-8 md:grid-cols-[1fr_1.6fr]",
        className
      )}
    >
      <div>
        <h2 className="text-3xl leading-[1.1] font-medium tracking-[-0.04em] text-balance md:text-4xl">
          {title}
        </h2>
        {contact && (
          <div className="mt-4 leading-7 text-muted-foreground">{contact}</div>
        )}
      </div>
      <div>
        {questions.length > 6 && (
          <div className="mb-3 flex h-12 items-center gap-3 rounded-2xl well px-4 focus-within:lifted">
            <SearchIcon aria-hidden className="size-4 text-muted-foreground" />
            <input
              type="search"
              aria-label="Search the questions"
              placeholder="What do you want to know?"
              value={words}
              onChange={(event) => setWords(event.target.value)}
              className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
            />
          </div>
        )}
        <Accordion>
          {found.map((question) => (
            <AccordionItem key={question.question} value={question.question}>
              <AccordionTrigger>{question.question}</AccordionTrigger>
              <AccordionContent>{question.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        {!found.length && (
          <p role="status" className="py-8 text-center text-muted-foreground">
            Nobody asked that yet. Write to us, and we&apos;ll answer
          </p>
        )}
      </div>
    </section>
  )
}
