"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { SwitchField } from "@/components/snug/switch-field"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"
import { Link } from "@/components/snug/link"

type CookieCategory = {
  name: string
  label: string
  enabledDescription: string
  disabledDescription: string
}

type CookieBannerProps = Omit<React.ComponentProps<"section">, "children"> & {
  text: string
  /** The ones people may say no to. All of them start switched off. */
  categories: CookieCategory[]
  /** The names of the ones that are allowed. */
  onChoose: (allowed: string[]) => void
  policy?: string
}

/** Asks fairly: saying no is as easy as saying yes. */
function CookieBanner({
  text,
  categories,
  onChoose,
  policy,
  className,
  motion,
  ...props
}: CookieBannerProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const [picking, setPicking] = React.useState(false)
  const [allowed, setAllowed] = React.useState<string[]>([])
  return (
    <section
      data-snug="cookie-banner"
      aria-label="Cookies"
      className={cn("w-full max-w-sm rounded-3xl floating p-6", className)}
      data-motion={motion}
      {...props}
    >
      <p className="text-sm leading-6 text-pretty">
        {text}{" "}
        {policy && (
          <Link
            href={policy}
            className="underline decoration-foreground/30 underline-offset-4"
          >
            Read more
          </Link>
        )}
      </p>
      {picking && (
        <div className="mt-2 divide-y divide-foreground/7">
          {categories.map((kind) => (
            <SwitchField
              key={kind.name}
              label={kind.label}
              checkedDescription={kind.enabledDescription}
              uncheckedDescription={kind.disabledDescription}
              checked={allowed.includes(kind.name)}
              onCheckedChange={(on) =>
                setAllowed((now) =>
                  on
                    ? [...now, kind.name]
                    : now.filter((name) => name !== kind.name)
                )
              }
            />
          ))}
        </div>
      )}
      <div className="mt-5 grid grid-cols-2 gap-2">
        {picking ? (
          <Button className="col-span-2" onClick={() => onChoose(allowed)}>
            Save my choice
          </Button>
        ) : (
          <>
            <Button variant="secondary" onClick={() => onChoose([])}>
              No, thanks
            </Button>
            <Button
              variant="secondary"
              onClick={() => onChoose(categories.map((kind) => kind.name))}
            >
              That&apos;s fine
            </Button>
            {/* With only one, yes and no have said it all. */}
            {categories.length > 1 && (
              <Button
                variant="ghost"
                size="sm"
                className="col-span-2"
                onClick={() => setPicking(true)}
              >
                Let me choose
              </Button>
            )}
          </>
        )}
      </div>
    </section>
  )
}

export { CookieBanner, type CookieCategory, type CookieBannerProps }
