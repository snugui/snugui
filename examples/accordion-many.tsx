"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/snug/accordion"

export default function Example() {
  return (
    <Accordion
      multiple
      defaultValue={["plan", "usage"]}
      className="w-full max-w-md"
    >
      <AccordionItem value="plan">
        <AccordionTrigger>Plan</AccordionTrigger>
        <AccordionContent>
          Pro, with 5 seats. It renews on July 1.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="usage">
        <AccordionTrigger>Usage</AccordionTrigger>
        <AccordionContent>
          34,200 of 100,000 requests this month.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="support">
        <AccordionTrigger>Support</AccordionTrigger>
        <AccordionContent>An answer within one day, by email.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
