import * as React from "react"

import {
  SectionText,
  SectionTitle,
} from "@/components/snug/blocks/section-text"
import { cn } from "cn"

type HeroSplitProps = Omit<React.ComponentProps<"section">, "title"> & {
  title: string
  text: string
  action: React.ReactNode
  /** Fills the whole right side. */
  image: React.ReactNode
  /** Sits on the photo, e.g. a price or a small card. */
  over?: React.ReactNode
}

/** Words on one side, a tall photo on the other, and something real on it. */
export function HeroSplit({
  title,
  text,
  action,
  image,
  over,
  className,
  ...props
}: HeroSplitProps) {
  return (
    <section
      data-snug="hero-split"
      className={cn(
        "grid w-full items-center gap-x-16 gap-y-10 lg:grid-cols-[1fr_0.85fr]",
        className
      )}
      {...props}
    >
      <div className="py-4">
        <SectionTitle as="h1" large className="md:text-6xl xl:text-7xl">
          {title}
        </SectionTitle>
        <SectionText className="mt-6 max-w-md">{text}</SectionText>
        <div className="mt-8 flex flex-wrap gap-2.5">{action}</div>
      </div>
      <div className="relative aspect-square overflow-hidden rounded-4xl bg-foreground/4 lg:aspect-4/5 [&_img]:size-full [&_img]:object-cover">
        {image}
        {over && <div className="absolute inset-x-4 bottom-4">{over}</div>}
      </div>
    </section>
  )
}
