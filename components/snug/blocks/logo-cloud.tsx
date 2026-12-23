import * as React from "react"

import { cn } from "cn"
import { Link } from "@/components/snug/link"

type LogoCloudProps = Omit<React.ComponentProps<"section">, "title"> & {
  /** Say what they do with you, not only that they do. */
  title: string
  /** Drawings in one color, or just their names. Only real customers. */
  logos: { name: string; href?: string; image?: React.ReactNode }[]
}

/** Who works with you. All in one tone, so none of them shouts. */
export function LogoCloud({
  title,
  logos,
  className,
  ...props
}: LogoCloudProps) {
  const look =
    "text-xl font-semibold tracking-[-0.035em] text-foreground/60 transition-colors duration-200"
  return (
    <section
      data-snug="logo-cloud"
      className={cn(
        "grid w-full items-center gap-x-12 gap-y-6 lg:grid-cols-[15rem_1fr]",
        className
      )}
      {...props}
    >
      <h2 className="leading-6 text-balance text-muted-foreground">{title}</h2>
      <ul className="flex flex-wrap items-center gap-x-10 gap-y-5 lg:justify-between">
        {logos.map((logo) => (
          <li key={logo.name}>
            {logo.href ? (
              <Link
                href={logo.href}
                aria-label={logo.name}
                className={cn(
                  look,
                  "rounded-md outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                )}
              >
                {logo.image ?? logo.name}
              </Link>
            ) : (
              <span className={look}>{logo.image ?? logo.name}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
