"use client"

import * as React from "react"
import { MenuIcon } from "lucide-react"

import {
  sectionLink,
  type SiteLink,
} from "@/components/snug/blocks/section-text"
import { Button } from "@/components/snug/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/snug/sheet"
import { cn } from "cn"
import { Link } from "@/components/snug/link"

type NavbarCenteredProps = Omit<React.ComponentProps<"header">, "children"> & {
  name: React.ReactNode
  /** Goes on the left. The name stays in the middle. */
  links: SiteLink[]
  action?: React.ReactNode
}

/** The name in the middle, like over the door of a shop. */
export function NavbarCentered({
  name,
  links,
  action,
  className,
  ...props
}: NavbarCenteredProps) {
  const [open, setOpen] = React.useState(false)
  return (
    <header
      data-snug="navbar-centered"
      className={cn(
        "grid h-18 w-full grid-cols-[1fr_auto_1fr] items-center gap-4",
        className
      )}
      {...props}
    >
      <nav aria-label="Main" className="flex gap-6 text-sm max-md:hidden">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className={sectionLink}>
            {link.label}
          </Link>
        ))}
      </nav>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open the menu"
              className="-ms-2 md:hidden"
            />
          }
        >
          <MenuIcon />
        </SheetTrigger>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>{name}</SheetTitle>
            <SheetDescription className="sr-only">All pages</SheetDescription>
          </SheetHeader>
          <nav aria-label="Main" className="grid gap-1 px-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg py-2 text-xl font-medium tracking-[-0.02em] outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
      <a
        href="#top"
        className="rounded-lg text-xl font-semibold tracking-[-0.035em] outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {name}
      </a>
      <div className="flex justify-end gap-1.5">{action}</div>
    </header>
  )
}
