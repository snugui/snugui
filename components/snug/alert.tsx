import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

const alertVariants = cva(
  "group/alert relative grid w-full gap-1 rounded-2xl px-4.5 py-4 text-start text-sm has-data-[snug=alert-action]:pe-28 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-3 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-(--alert) *:[svg:not([class*='size-'])]:size-4.5",
  {
    variants: {
      variant: {
        default: "bg-foreground/4 [--alert:var(--foreground)]",
        positive:
          "bg-(--positive-fill)/10 [--alert:var(--positive)] *:data-[snug=alert-title]:text-positive",
        warning:
          "bg-(--warning,var(--chart-3))/14 [--alert:color-mix(in_oklab,var(--warning,var(--chart-3)),var(--foreground)_45%)]",
        destructive:
          "bg-(--negative-fill)/10 [--alert:var(--negative)] *:data-[snug=alert-title]:text-negative",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Alert({
  className,
  variant,
  motion,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof alertVariants> & {
    /** How lively it is. The nearest setting wins. */ motion?: Motion
  }) {
  return (
    <div
      data-snug="alert"
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      data-motion={motion}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="alert-title"
      className={cn(
        "font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="alert-description"
      className={cn(
        "text-sm text-balance text-muted-foreground md:text-pretty [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
        className
      )}
      {...props}
    />
  )
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="alert-action"
      className={cn("absolute end-3 top-1/2 -translate-y-1/2", className)}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription, AlertAction }
