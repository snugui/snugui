"use client"

import * as React from "react"

import type { NavLink } from "@/components/snug/blocks/sidebar-nav"
import { Link } from "@/components/snug/link"
import { cn } from "cn"

type MobileTabBarProps = Omit<React.ComponentProps<"nav">, "children"> & {
  /** Three to five. More don't fit under a thumb. */
  links: NavLink[]
  activeId: string
  /** Not needed when every link has its own `href`. */
  onNavigate?: (id: string) => void
}

/** The menu for phones, right under the thumb. */
export function MobileTabBar({
  links,
  activeId,
  onNavigate,
  className,
  ...props
}: MobileTabBarProps) {
  const index = links.findIndex((link) => link.id === activeId)
  return (
    <nav
      data-snug="mobile-tab-bar"
      aria-label="Main"
      className={cn(
        "border-t border-foreground/7 bg-background pb-[env(safe-area-inset-bottom)]",
        className
      )}
      {...props}
    >
      <ul
        className="relative grid"
        style={{ gridTemplateColumns: `repeat(${links.length}, 1fr)` }}
      >
        {index >= 0 && (
          <li
            aria-hidden
            style={{
              width: `${100 / links.length}%`,
              translate: `calc(${index * 100}% * var(--dir, 1)) 0`,
            }}
            className="pointer-events-none absolute inset-y-0 start-0 grid justify-items-center pt-2 transition-[translate] duration-300 ease-snug motion-reduce:transition-none"
          >
            <span className="h-8 w-14 rounded-full bg-foreground/8" />
          </li>
        )}
        {links.map((link) => {
          const press = {
            "aria-current":
              link.id === activeId ? ("page" as const) : undefined,
            onClick: () => onNavigate?.(link.id),
            className: cn(
              "relative flex h-16 w-full flex-col items-center gap-1 pt-2 text-[11px] font-medium text-muted-foreground transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset [&_svg]:size-5",
              link.id === activeId && "text-foreground"
            ),
          }
          const inside = (
            <>
              <span className="relative grid h-8 w-14 place-items-center">
                {link.icon}
                {!!link.count && (
                  <span
                    aria-hidden
                    className="absolute start-1/2 top-0 ms-1 grid h-4 min-w-4 place-items-center rounded-full bg-foreground px-1 text-[10px] text-background tabular-nums shadow-[0_0_0_2px_var(--background)]"
                  >
                    {link.count > 9 ? "9+" : link.count}
                  </span>
                )}
              </span>
              {link.label}
              {!!link.count && (
                <span className="sr-only">, {link.count} new</span>
              )}
            </>
          )
          return (
            <li key={link.id}>
              {link.href ? (
                <Link href={link.href} {...press}>
                  {inside}
                </Link>
              ) : (
                <button type="button" {...press}>
                  {inside}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
