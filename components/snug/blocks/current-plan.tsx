"use client"

import * as React from "react"

import { Card } from "@/components/snug/card"
import { cn } from "cn"
import { useLocale } from "@/components/snug/locale-provider"
import { Link } from "@/components/snug/link"

type CurrentPlanProps = Omit<React.ComponentProps<typeof Card>, "children"> & {
  plan: string
  price: string
  /** Like "July 1". */
  renewsOn: string
  /** Set it once people cancelled. */
  canceled?: boolean
  card?: { brand: string; last4: string; href: string }
  usage: { name: string; used: number; max?: number }[]
  actions: React.ReactNode
}

/** What you have, what it costs, and when. No small letters. */
export function CurrentPlan({
  plan,
  price,
  renewsOn,
  canceled = false,
  card,
  usage,
  actions,
  ...props
}: CurrentPlanProps) {
  const { locale } = useLocale()
  return (
    <Card {...props}>
      <div className="px-6 py-1">
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <div>
            <p className="text-muted-foreground">Your plan</p>
            <h2 className="mt-1 text-3xl leading-none font-medium tracking-[-0.045em]">
              {plan}
            </h2>
          </div>
          <div className="flex gap-1.5">{actions}</div>
        </div>
        <p className="mt-4 max-w-md text-base leading-6 text-pretty">
          {canceled ? (
            <>
              It works until {renewsOn}.{" "}
              <span className="text-muted-foreground">
                After that you pay nothing.
              </span>
            </>
          ) : (
            <>
              {price}, next on {renewsOn}
              {card && (
                <>
                  {" "}
                  from{" "}
                  <Link
                    href={card.href}
                    className="rounded-sm underline decoration-foreground/25 underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {card.brand} {card.last4}
                  </Link>
                </>
              )}
              .
            </>
          )}
        </p>
        <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 border-t border-foreground/7 pt-5">
          {usage.map((use) => {
            const full = use.max !== undefined && use.used >= use.max
            return (
              <div key={use.name}>
                <dt className="text-muted-foreground">{use.name}</dt>
                <dd
                  className={cn(
                    "mt-0.5 font-medium tabular-nums",
                    full && "text-negative"
                  )}
                >
                  {use.used.toLocaleString(locale)}
                  {use.max !== undefined && (
                    <span
                      className={cn(
                        !full && "font-normal text-muted-foreground"
                      )}
                    >
                      {" "}
                      of {use.max.toLocaleString(locale)}
                    </span>
                  )}
                </dd>
              </div>
            )
          })}
        </dl>
      </div>
    </Card>
  )
}
