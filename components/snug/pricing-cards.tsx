"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { Tabs, TabsList, TabsTrigger } from "@/components/snug/tabs"
import { formatValue } from "@/components/snug/lib/chart"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"
import { useLocale } from "@/components/snug/locale-provider"

type BillingPeriod = "monthly" | "yearly"

type PricingPlan = {
  name: string
  /** Who it is for, in a few words. */
  description: string
  /** What a month costs when paid every month. */
  monthly: number
  /** What a month costs when paid once a year. */
  yearly: number
  /** The plan below this one, which it includes. */
  includes?: string
  /** Only what is new in this one. */
  features: string[]
  /** Stands out from the others. Use it once. */
  highlighted?: boolean
  /** The button for this plan. */
  action: (billing: BillingPeriod) => React.ReactNode
}

type PricingCardsProps = Omit<React.ComponentProps<"div">, "children"> & {
  plans: PricingPlan[]
  currency?: string
  /** Said under the price, e.g. "a person each month". */
  unit?: string
  defaultBilling?: BillingPeriod
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
}

/** Prices side by side. Each plan only says what it adds to the one before. */
function PricingCards({
  plans,
  currency: givenCurrency,
  unit = "a month",
  defaultBilling = "yearly",
  look,
  motion,
  className,
  ...props
}: PricingCardsProps) {
  const { locale, currency: ownCurrency } = useLocale()
  const currency = givenCurrency ?? ownCurrency
  const [billing, setBilling] = React.useState<BillingPeriod>(defaultBilling)
  const saves = Math.max(
    0,
    ...plans.map((plan) =>
      plan.monthly ? Math.round((1 - plan.yearly / plan.monthly) * 100) : 0
    )
  )
  const say = (value: number) =>
    formatValue(value, "currency", currency, locale)
  return (
    <div
      data-snug="pricing-cards"
      data-look={look}
      data-motion={motion}
      className={cn("@container/plans", className)}
      {...props}
    >
      <div className="mb-8 flex flex-col items-center gap-2.5">
        <Tabs
          value={billing}
          onValueChange={(next) => setBilling(next as BillingPeriod)}
        >
          <TabsList variant="segmented" aria-label="How often you pay">
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="yearly">Yearly</TabsTrigger>
          </TabsList>
        </Tabs>
        {saves > 0 && (
          <p aria-live="polite" className="text-sm text-muted-foreground">
            {billing === "yearly"
              ? `You save up to ${saves}%`
              : `Yearly saves up to ${saves}%`}
          </p>
        )}
      </div>
      <div
        className="grid gap-5 @[46rem]/plans:grid-cols-(--plans) @[46rem]/plans:gap-y-0"
        style={
          {
            "--plans": `repeat(${plans.length}, minmax(0, 1fr))`,
          } as React.CSSProperties
        }
      >
        {plans.map((plan) => {
          const price = plan[billing]
          return (
            <section
              key={plan.name}
              aria-label={plan.name}
              className={cn(
                "flex flex-col px-(--look-pad,1.5rem) py-6",
                // Prices and buttons line up, also when a text needs two lines.
                "@[46rem]/plans:row-span-6 @[46rem]/plans:grid @[46rem]/plans:grid-rows-subgrid",
                plan.highlighted
                  ? "rounded-2xl lifted [--look-pad:1.5rem]"
                  : "surface"
              )}
            >
              <h3 className="font-medium tracking-[-0.01em]">{plan.name}</h3>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {plan.description}
              </p>
              <p className="mt-6 text-4xl font-medium tracking-[-0.04em] tabular-nums">
                {price === 0 ? "Free" : say(price)}
              </p>
              <p className="mt-1 h-5 text-sm text-muted-foreground">
                {price === 0
                  ? "For as long as you like"
                  : billing === "yearly"
                    ? `${unit}, ${say(price * 12)} a year`
                    : unit}
              </p>
              <div className="mt-6 [&>*]:w-full">{plan.action(billing)}</div>
              <div className="mt-6 text-sm">
                <p className="font-medium">
                  {plan.includes
                    ? `Everything in ${plan.includes}, and`
                    : "What you get"}
                </p>
                <ul className="mt-3 grid gap-2.5 text-muted-foreground">
                  {plan.features.map((one) => (
                    <li key={one} className="flex gap-2.5 leading-5">
                      <CheckIcon
                        aria-hidden
                        className="mt-0.5 size-4 shrink-0 text-foreground/45"
                      />
                      {one}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

export {
  PricingCards,
  type BillingPeriod,
  type PricingPlan,
  type PricingCardsProps,
}
