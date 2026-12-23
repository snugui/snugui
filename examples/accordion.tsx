import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/snug/accordion"

export default function Example() {
  return (
    <Accordion defaultValue={["arrive"]} className="w-full max-w-md">
      <AccordionItem value="arrive">
        <AccordionTrigger>Is there a free plan?</AccordionTrigger>
        <AccordionContent>
          Yes, for up to 3 people, for as long as you like. No card needed.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="back">
        <AccordionTrigger>Can I cancel at any time?</AccordionTrigger>
        <AccordionContent>
          Yes, with one press. You keep access until the end of the month.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="gift">
        <AccordionTrigger>Do you train AI on our data?</AccordionTrigger>
        <AccordionContent>
          No. Your data is only used to answer you.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
