import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

function Accordion({
  className,
  motion,
  ...props
}: AccordionPrimitive.Root.Props & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <AccordionPrimitive.Root
      data-snug="accordion"
      // Searching the page finds closed answers too, and opens them.
      hiddenUntilFound
      className={cn("flex w-full flex-col", className)}
      data-motion={motion}
      {...props}
    />
  )
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-snug="accordion-item"
      className={cn("border-foreground/8 not-last:border-b", className)}
      {...props}
    />
  )
}

function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionPrimitive.Trigger.Props) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-snug="accordion-trigger"
        className={cn(
          "group/accordion-trigger flex flex-1 items-center justify-between gap-4 rounded-lg py-4 text-start text-[15px] font-medium tracking-[-0.01em] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-disabled:pointer-events-none data-disabled:opacity-45",
          className
        )}
        {...props}
      >
        {children}
        {/* A plus that turns into a minus. */}
        <span
          aria-hidden
          data-snug="accordion-trigger-icon"
          className="relative grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors group-hover/accordion-trigger:bg-foreground/6 group-hover/accordion-trigger:text-foreground"
        >
          <span className="absolute h-[1.5px] w-3 rounded-full bg-current" />
          <span className="absolute h-3 w-[1.5px] rounded-full bg-current transition-transform duration-300 ease-out group-aria-expanded/accordion-trigger:rotate-90 motion-reduce:transition-none" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-snug="accordion-content"
      className="overflow-hidden text-sm motion-reduce:animate-none! data-open:animate-accordion-down data-closed:animate-accordion-up"
      {...props}
    >
      <div
        className={cn(
          // It only fades in. Moving would make the panel too tall for a moment.
          "h-(--accordion-panel-height) translate-none! pe-10 pt-0 pb-5 leading-relaxed text-muted-foreground data-ending-style:h-0 data-starting-style:h-0 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
          className
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
