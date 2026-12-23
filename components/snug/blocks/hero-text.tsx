import * as React from "react"

import {
  SectionText,
  SectionTitle,
} from "@/components/snug/blocks/section-text"
import { cn } from "cn"

type HeroTextProps = Omit<React.ComponentProps<"section">, "title"> & {
  title: string
  text: string
  action: React.ReactNode
  /** A quiet line at the end, e.g. where you are. */
  description?: React.ReactNode
}

/** Only words, very large. For people who know what they want to say. */
export function HeroText({
  title,
  text,
  action,
  description,
  className,
  ...props
}: HeroTextProps) {
  return (
    <section
      data-snug="hero-text"
      className={cn("w-full py-10 md:py-16", className)}
      {...props}
    >
      <SectionTitle as="h1" large className="max-w-4xl md:text-8xl">
        {title}
      </SectionTitle>
      <div className="mt-8 flex flex-wrap items-end justify-between gap-x-16 gap-y-8 md:mt-14">
        <div className="max-w-md">
          <SectionText>{text}</SectionText>
          <div className="mt-6 flex flex-wrap gap-2.5">{action}</div>
        </div>
        {description && (
          <div className="text-sm leading-6 text-muted-foreground">
            {description}
          </div>
        )}
      </div>
    </section>
  )
}
