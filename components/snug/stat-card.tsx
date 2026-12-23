"use client"

import * as React from "react"

import {
  TrendBadge,
  describeChange,
  toneColors,
  type StatFormat,
} from "@/components/snug/trend-badge"
import { AnimatedText } from "@/components/snug/animated-number"
import { drawPath, formatValue, sampleCurve } from "@/components/snug/lib/chart"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"
import { useLocale } from "@/components/snug/locale-provider"
import { Link } from "@/components/snug/link"

type StatCardProps = Omit<StatShellProps, "children"> & {
  label: string
  value: number
  /** The same figure for the earlier period. The change is worked out from it. */
  previous: number
  /** What the earlier period is called, e.g. "last month". */
  comparedTo: string
  /** Recent values, oldest first. Used by the line and bars designs. */
  trend?: number[]
  format?: StatFormat
  currency?: string
  /** Turn on for figures like churn or refunds, where going down is good. */
  lowerIsBetter?: boolean
  /** Turn on for figures where more is neither good nor bad. It stays grey. */
  neutral?: boolean
  /** Makes the whole card a link. */
  href?: string
  variant?: "line" | "bars"
}

function TrendLine({ data }: { data: number[] }) {
  const id = React.useId()
  const low = Math.min(...data)
  const range = Math.max(...data) - low || 1
  const toY = (amount: number) => 74 - ((amount - low) / range) * 56
  // The line stops short of the edge so its end point has room.
  const clampY = (y: number) => Math.min(88, Math.max(8, y))
  const line = drawPath(
    sampleCurve(data, 97).map((amount, i) => [
      (i / 96) * 90,
      clampY(toY(amount)),
    ])
  )
  const end = { x: 90, y: toY(data[data.length - 1]!) }

  return (
    <div
      aria-hidden
      dir="ltr"
      data-part="line"
      className="relative min-h-14 flex-1"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
      >
        <defs>
          <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--tone-to)" stopOpacity="0.28" />
            <stop offset="1" stopColor="var(--tone-to)" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id={`${id}-line`}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="90"
            y2="0"
          >
            <stop offset="0" stopColor="var(--tone-from)" stopOpacity="0.35" />
            <stop offset="0.5" stopColor="var(--tone-from)" />
            <stop offset="1" stopColor="var(--tone-to)" />
          </linearGradient>
          {/* Fades the fill out before the end point, so it has no hard edge. */}
          <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0.68" stopColor="white" />
            <stop offset="0.9" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id={`${id}-mask`}>
            <rect width="100" height="100" fill={`url(#${id}-fade)`} />
          </mask>
        </defs>
        <path
          d={`${line}V100H0Z`}
          fill={`url(#${id}-fill)`}
          mask={`url(#${id}-mask)`}
        />
        <path
          d={line}
          fill="none"
          stroke={`url(#${id}-line)`}
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span
        style={{ left: `${end.x}%`, top: `${end.y}%` }}
        className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--tone-to) shadow-[0_0_0_2px_var(--card),0_0_0_6px_color-mix(in_oklab,var(--tone-to)_16%,transparent)]"
      />
    </div>
  )
}

function TrendBars({ data }: { data: number[] }) {
  // Everything is measured from zero, so losses hang below the zero line.
  const top = Math.max(...data, 0)
  const bottom = Math.min(...data, 0)
  const range = top - bottom || 1
  // Bars and gaps share the width about equally, however many there are.
  // Rounding to whole pixels keeps every bar the same thickness.
  const width = `round(clamp(3px, ${50 / data.length}%, 8px), 1px)`

  return (
    <div aria-hidden dir="ltr" className="h-14 px-5 pb-5">
      <div className="flex h-full justify-between">
        {data.map((amount, index) => (
          <span key={index} style={{ width }} className="relative">
            <span
              data-part="bar"
              style={{
                transformOrigin: amount < 0 ? "top" : "bottom",
                animationDelay: `calc(${index * 18}ms * var(--lively, 0))`,
                [amount < 0 ? "top" : "bottom"]:
                  `${((amount < 0 ? top : -bottom) / range) * 100}%`,
                height: `max(3px, ${(Math.abs(amount) / range) * 100}%)`,
              }}
              className={cn(
                "absolute inset-x-0 rounded-full from-(--tone-from) to-(--tone-to)",
                amount < 0 ? "bg-linear-to-t" : "bg-linear-to-b",
                index < data.length - 1 && "opacity-35"
              )}
            />
          </span>
        ))}
      </div>
    </div>
  )
}

function StatCard({
  label,
  value,
  previous,
  comparedTo,
  trend = [],
  format = "number",
  currency: givenCurrency,
  lowerIsBetter = false,
  neutral = false,
  href,
  variant = "line",
  look,
  motion,
  loading = false,
  className,
  ...props
}: StatCardProps) {
  const { locale, currency: ownCurrency } = useLocale()
  const currency = givenCurrency ?? ownCurrency
  const change = describeChange({
    locale,
    value,
    previous,
    comparedTo,
    format,
    lowerIsBetter,
    neutral,
  })
  const hasTrend = trend.length > 1

  const changeText = (
    <p
      className={cn(
        "flex min-w-0 gap-x-2 gap-y-1.5 text-xs",
        hasTrend ? "flex-col items-end text-end" : "flex-wrap items-center"
      )}
    >
      {change.direction !== "same" && <TrendBadge change={change} />}
      <span className="text-muted-foreground">{change.detail}</span>
    </p>
  )

  return (
    <div
      data-snug="stat-card"
      data-variant={variant}
      data-tone={change.tone}
      data-look={look}
      data-motion={motion}
      aria-busy={loading || undefined}
      className={cn(
        "group/stat relative flex flex-col overflow-hidden surface text-card-foreground",
        toneColors[change.tone],
        href &&
          "transition duration-300 ease-out focus-within:ring-2 focus-within:ring-ring hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgb(0_0_0/0.04),0_24px_40px_-20px_rgb(0_0_0/0.2)] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className
      )}
      {...props}
    >
      {loading ? (
        <div className="flex flex-1 animate-pulse flex-col px-(--look-pad,1.25rem) py-5 motion-reduce:animate-none">
          <span className="sr-only">Loading {label}</span>
          <div className="h-4 w-28 rounded-md bg-foreground/6" />
          <div className="mt-3 h-7 w-36 rounded-lg bg-foreground/6" />
          <div className="mt-6 min-h-14 flex-1 rounded-xl bg-foreground/4" />
        </div>
      ) : (
        <>
          <div
            className={cn(
              "flex items-start justify-between gap-4 px-(--look-pad,1.25rem) py-5",
              (!hasTrend || variant === "bars") && "flex-1"
            )}
          >
            <div className="min-w-min">
              <div className="text-sm text-muted-foreground">
                {href ? (
                  <Link
                    href={href}
                    className="outline-none after:absolute after:inset-0 after:z-10"
                  >
                    {label}
                  </Link>
                ) : (
                  label
                )}
              </div>
              <div className="mt-2.5 text-3xl leading-none font-medium tracking-[-0.025em] whitespace-nowrap">
                <AnimatedText
                  text={formatValue(value, format, currency, locale)}
                />
              </div>
              {!hasTrend && <div className="mt-4">{changeText}</div>}
            </div>
            {hasTrend && changeText}
          </div>
          {hasTrend &&
            (variant === "bars" ? (
              <TrendBars data={trend.slice(-28)} />
            ) : (
              <TrendLine data={trend} />
            ))}
        </>
      )}
    </div>
  )
}

type StatShellProps = Omit<React.ComponentProps<"div">, "title"> & {
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  /** Makes the whole card a link. Needs a label to name it. */
  href?: string
  /** Holds the card's place while the numbers are on their way. */
  loading?: boolean
}

/** The card itself, shared by every kind of stat card. */
function StatShell({
  look,
  motion,
  href,
  loading = false,
  className,
  children,
  ...props
}: StatShellProps) {
  return (
    <div
      data-snug="stat-shell"
      data-look={look}
      data-motion={motion}
      aria-busy={loading || undefined}
      className={cn(
        "@container/stat relative flex min-h-56 flex-col overflow-hidden surface text-card-foreground",
        href &&
          "transition duration-300 ease-out focus-within:ring-2 focus-within:ring-ring hover:-translate-y-0.5 hover:shadow-[0_2px_4px_rgb(0_0_0/0.04),0_24px_40px_-20px_rgb(0_0_0/0.2)] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        className
      )}
      {...props}
    >
      <div className="flex flex-1 flex-col px-(--look-pad,1.25rem) py-5">
        {loading ? (
          <div className="flex flex-1 animate-pulse flex-col motion-reduce:animate-none">
            <span className="sr-only">Loading</span>
            <div className="h-4 w-28 rounded-md bg-foreground/6" />
            <div className="mt-3 h-8 w-36 rounded-lg bg-foreground/6" />
            <div className="mt-6 flex-1 rounded-xl bg-foreground/4" />
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  )
}

function StatLabel({
  href,
  className,
  children,
}: {
  href?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      data-snug="stat-label"
      className={cn("text-sm text-muted-foreground", className)}
    >
      {href ? (
        <Link
          href={href}
          className="outline-none after:absolute after:inset-0 after:z-10"
        >
          {children}
        </Link>
      ) : (
        children
      )}
    </div>
  )
}

function StatNumber({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="stat-number"
      className={cn(
        "text-3xl leading-none font-medium tracking-[-0.03em]",
        className
      )}
      {...props}
    />
  )
}

export {
  StatCard,
  StatLabel,
  StatNumber,
  StatShell,
  type StatCardProps,
  type StatShellProps,
}
