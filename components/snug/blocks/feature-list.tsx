import * as React from "react"

import { SectionTitle } from "@/components/snug/blocks/section-text"
import { cn } from "cn"

type FeatureListProps = Omit<React.ComponentProps<"section">, "title"> & {
  title: string
  lines: { title: string; text: string; icon?: React.ReactNode }[]
}

/** Many small things, without a box around each. Easy to read down. */
export function FeatureList({
  title,
  lines,
  className,
  ...props
}: FeatureListProps) {
  return (
    <section
      data-snug="feature-list"
      className={cn(
        "grid w-full gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.8fr]",
        className
      )}
      {...props}
    >
      <SectionTitle>{title}</SectionTitle>
      <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
        {lines.map((line) => (
          <div key={line.title}>
            <dt className="flex items-center gap-2.5 font-medium [&_svg]:size-4.5">
              {line.icon}
              {line.title}
            </dt>
            <dd className="mt-1.5 leading-6 text-pretty text-muted-foreground">
              {line.text}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
