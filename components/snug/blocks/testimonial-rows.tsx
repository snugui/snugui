import * as React from "react"

import { InitialsAvatar } from "@/components/snug/initials-avatar"
import { Marquee } from "@/components/snug/marquee"
import { cn } from "cn"

type TestimonialRowsProps = Omit<
  React.ComponentProps<"section">,
  "children"
> & {
  /** Short ones work best, up to about 15 words. */
  quotes: { quote: string; author: string; role?: string }[]
  /** Seconds for one full round. */
  seconds?: number
}

/** Two rows that slowly pass each other. They stop when you want to read. */
export function TestimonialRows({
  quotes,
  seconds = 60,
  className,
  ...props
}: TestimonialRowsProps) {
  const half = Math.ceil(quotes.length / 2)
  return (
    <section
      data-snug="testimonial-rows"
      aria-label="What people say"
      className={cn("grid w-full gap-4", className)}
      {...props}
    >
      {[quotes.slice(0, half), quotes.slice(half)].map((row, index) => (
        <Marquee
          key={index}
          aria-label={index ? "More voices" : "Voices"}
          role="group"
          seconds={index ? seconds * 1.15 : seconds}
          back={index === 1}
          className="[--gap:1rem]"
        >
          {row.map((one) => (
            <figure
              key={one.author}
              className="flex w-76 shrink-0 flex-col justify-between gap-6 self-stretch rounded-3xl bg-foreground/4 p-6"
            >
              <blockquote className="text-[17px] leading-[1.5] tracking-[-0.012em] text-pretty">
                {one.quote}
              </blockquote>
              <figcaption className="flex items-center gap-3 text-sm">
                <InitialsAvatar name={one.author} className="size-9" />
                <span className="min-w-0 leading-5">
                  <span className="block truncate font-medium">
                    {one.author}
                  </span>
                  {one.role && (
                    <span className="block truncate text-muted-foreground">
                      {one.role}
                    </span>
                  )}
                </span>
              </figcaption>
            </figure>
          ))}
        </Marquee>
      ))}
    </section>
  )
}
