"use client"

import * as React from "react"
import { MenuIcon, XIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { InitialsAvatar } from "@/components/snug/initials-avatar"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"
import { Link } from "@/components/snug/link"

type SiteLink = { label: string; href: string }

/** The menu on top of a website. On a phone it opens over the page. */
function Navbar({
  name,
  links,
  action,
  className,
  motion,
  ...props
}: Omit<React.ComponentProps<"header">, "children"> & {
  name: React.ReactNode
  links: SiteLink[]
  /** The one thing people should do. */
  action?: React.ReactNode
} & { /** How lively it is. The nearest setting wins. */ motion?: Motion }) {
  const [open, setOpen] = React.useState(false)
  const id = React.useId()
  return (
    <header
      data-snug="navbar"
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      className={cn("relative z-20", className)}
      data-motion={motion}
      {...props}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center gap-10 px-5 md:px-8">
        <a
          href="#top"
          className="rounded-md text-lg font-semibold tracking-[-0.025em] outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {name}
        </a>
        <nav aria-label="Main" className="flex gap-7 max-md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md text-sm text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ms-auto flex items-center gap-1.5">
          {action}
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Close the menu" : "Open the menu"}
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen(!open)}
            className="-me-2.5 md:hidden"
          >
            {open ? <XIcon /> : <MenuIcon />}
          </Button>
        </div>
      </div>
      <nav
        id={id}
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-3 top-full animate-in rounded-3xl floating p-3 duration-200 fade-in-0 slide-in-from-top-2 motion-reduce:animate-none md:hidden"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="block rounded-2xl px-4 py-3 text-lg font-medium tracking-[-0.015em] outline-none hover:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-ring"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}

/** The first thing people read, with your product right under it. */
function Hero({
  title,
  text,
  actions,
  children,
  className,
  motion,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode
  text: React.ReactNode
  actions?: React.ReactNode
} & { /** How lively it is. The nearest setting wins. */ motion?: Motion }) {
  return (
    <section
      data-snug="hero"
      className={cn("mx-auto max-w-6xl px-5 pt-14 md:px-8 md:pt-24", className)}
      data-motion={motion}
      {...props}
    >
      <div className="grid items-end gap-x-16 gap-y-7 md:grid-cols-[1.35fr_1fr]">
        <h1 className="text-[2.75rem] leading-[1.02] font-medium tracking-[-0.05em] text-balance md:text-7xl">
          {title}
        </h1>
        <div className="md:pb-1.5">
          <p className="text-lg leading-7 text-pretty text-muted-foreground">
            {text}
          </p>
          {actions && (
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {actions}
            </div>
          )}
        </div>
      </div>
      {children && <div className="mt-14 md:mt-20">{children}</div>}
    </section>
  )
}

/** One thing your product does, next to the real thing doing it. */
function FeatureSection({
  title,
  text,
  flip = false,
  children,
  className,
  motion,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: string
  text: React.ReactNode
  /** Puts the words on the right. Take turns, so the page has a rhythm. */
  flip?: boolean
} & { /** How lively it is. The nearest setting wins. */ motion?: Motion }) {
  return (
    <section
      data-snug="feature-section"
      className={cn(
        "mx-auto grid w-full max-w-6xl items-center gap-x-20 gap-y-9 px-5 md:grid-cols-2 md:px-8",
        className
      )}
      data-motion={motion}
      {...props}
    >
      <div className={cn("max-w-md", flip && "md:order-2")}>
        <h2 className="text-3xl leading-[1.12] font-medium tracking-[-0.035em] text-balance md:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-[17px] leading-7 text-pretty text-muted-foreground">
          {text}
        </p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

/** One customer, in their own words. Use a real one. */
function Testimonial({
  author,
  role,
  children,
  className,
  motion,
  ...props
}: React.ComponentProps<"figure"> & { author: string; role: string } & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <figure
      data-snug="testimonial"
      className={cn("mx-auto w-full max-w-4xl px-5 md:px-8", className)}
      data-motion={motion}
      {...props}
    >
      <blockquote className="text-[1.75rem] leading-[1.25] font-medium tracking-[-0.03em] text-pretty md:text-[2.5rem]">
        {children}
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-3.5 text-sm">
        <InitialsAvatar name={author} className="size-11 text-sm" />
        <span>
          <span className="block font-medium">{author}</span>
          <span className="block text-muted-foreground">{role}</span>
        </span>
      </figcaption>
    </figure>
  )
}

/** Who uses it. Give your own logos, in one color. */
function LogoStrip({
  title,
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & { title: string }) {
  return (
    <section
      data-snug="site-logos"
      className={cn(
        "mx-auto flex max-w-6xl flex-wrap items-center gap-x-12 gap-y-5 px-5 text-foreground/65 md:px-8",
        className
      )}
      {...props}
    >
      <h2 className="w-full text-sm text-muted-foreground lg:w-36">{title}</h2>
      {children}
    </section>
  )
}

/** The end of the page: every link in plain groups, and nothing else. */
function Footer({
  name,
  text,
  groups,
  description,
  className,
  motion,
  ...props
}: Omit<React.ComponentProps<"footer">, "children"> & {
  name: React.ReactNode
  text?: string
  groups: { name: string; links: SiteLink[] }[]
  description?: React.ReactNode
} & { /** How lively it is. The nearest setting wins. */ motion?: Motion }) {
  return (
    <footer
      data-snug="footer"
      className={cn("border-t border-foreground/7", className)}
      data-motion={motion}
      {...props}
    >
      <div className="mx-auto grid max-w-6xl gap-x-10 gap-y-10 px-5 py-14 md:grid-cols-[1.4fr_2fr] md:px-8">
        <div>
          <div className="text-lg font-semibold tracking-[-0.025em]">
            {name}
          </div>
          {text && (
            <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
              {text}
            </p>
          )}
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {groups.map((group) => (
            <nav key={group.name} aria-label={group.name}>
              <h2 className="text-sm font-medium">{group.name}</h2>
              <ul className="mt-3 grid gap-2.5 text-sm">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="rounded-md text-muted-foreground transition-colors duration-150 outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        {description && (
          <p className="text-[13px] text-muted-foreground md:col-span-2">
            {description}
          </p>
        )}
      </div>
    </footer>
  )
}

export {
  FeatureSection,
  Footer,
  Hero,
  LogoStrip,
  Navbar,
  Testimonial,
  type SiteLink,
}
