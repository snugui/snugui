import * as React from "react"

import { SectionTitle } from "@/components/snug/blocks/section-text"
import { cn } from "cn"

type CtaBannerProps = Omit<React.ComponentProps<"section">, "title"> & {
  title: string
  text?: string
  action: React.ReactNode
}

/** The last push before the end. Dark on light, and light on dark. */
export function CtaBanner({
  title,
  text,
  action,
  className,
  ...props
}: CtaBannerProps) {
  return (
    <section
      data-snug="cta-banner"
      className={cn(
        "flex w-full flex-wrap items-end justify-between gap-x-12 gap-y-8 rounded-4xl bg-primary p-8 text-primary-foreground md:p-12",
        className
      )}
      {...props}
    >
      <div className="max-w-xl">
        <SectionTitle>{title}</SectionTitle>
        {text && (
          <p className="mt-3 text-lg leading-7 text-pretty opacity-75">
            {text}
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-2.5">{action}</div>
    </section>
  )
}
