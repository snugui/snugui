import * as React from "react"
import { CheckIcon } from "lucide-react"

import {
  SectionText,
  SectionTitle,
} from "@/components/snug/blocks/section-text"
import { cn } from "cn"

type PricingSingleProps = Omit<React.ComponentProps<"section">, "title"> & {
  title: string
  text: string
  price: string
  /** Like "once" or "a month". */
  per: string
  features: string[]
  action: React.ReactNode
  /** Takes the last worry away, e.g. "30 days to change your mind". */
  promise?: string
}

/** One price for everything. Nothing to compare, nothing to regret. */
export function PricingSingle({
  title,
  text,
  price,
  per,
  features,
  action,
  promise,
  className,
  ...props
}: PricingSingleProps) {
  return (
    <section
      data-snug="pricing-single"
      className={cn(
        "grid w-full items-center gap-x-16 gap-y-10 lg:grid-cols-[1fr_24rem]",
        className
      )}
      {...props}
    >
      <div>
        <SectionTitle>{title}</SectionTitle>
        <SectionText className="mt-4 max-w-md">{text}</SectionText>
        <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {features.map((add) => (
            <li key={add} className="flex gap-3">
              <CheckIcon className="mt-1 size-4 shrink-0" /> {add}
            </li>
          ))}
        </ul>
      </div>
      <div className="surface p-8 text-center">
        <p className="text-6xl leading-none font-medium tracking-[-0.055em]">
          {price}
        </p>
        <p className="mt-2 text-muted-foreground">{per}</p>
        <div className="mt-8 grid">{action}</div>
        {promise && (
          <p className="mt-4 text-sm text-muted-foreground">{promise}</p>
        )}
      </div>
    </section>
  )
}
