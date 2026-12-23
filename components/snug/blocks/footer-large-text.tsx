import * as React from "react"

import {
  sectionLink,
  type SiteLink,
} from "@/components/snug/blocks/section-text"
import { cn } from "cn"
import { Link } from "@/components/snug/link"

type FooterLargeTextProps = Omit<React.ComponentProps<"footer">, "children"> & {
  /** Set as large as the page allows. Short names work best. */
  name: string
  links: SiteLink[]
  description: React.ReactNode
}

/** Ends with your name, as large as it gets. */
export function FooterLargeText({
  name,
  links,
  description,
  className,
  ...props
}: FooterLargeTextProps) {
  return (
    <footer
      data-snug="footer-large-text"
      className={cn("@container w-full", className)}
      {...props}
    >
      <div className="flex flex-wrap justify-between gap-x-10 gap-y-4 border-t border-foreground/8 pt-6 text-sm">
        <nav aria-label="More pages" className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={sectionLink}>
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-muted-foreground">{description}</p>
      </div>
      <p
        aria-hidden
        style={{
          fontSize: `${Math.min(38, 172 / Math.max(4, name.length))}cqw`,
        }}
        className="-ms-[0.05em] mt-6 overflow-hidden pb-[0.12em] leading-[0.95] font-semibold tracking-[-0.075em] whitespace-nowrap"
      >
        {name}
      </p>
    </footer>
  )
}
