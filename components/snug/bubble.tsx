import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"

function BubbleGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="bubble-group"
      className={cn("flex min-w-0 flex-col gap-2", className)}
      {...props}
    />
  )
}

const bubbleVariants = cva(
  "group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col gap-1 group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=ghost]:max-w-full",
  {
    variants: {
      variant: {
        default:
          "*:data-[snug=bubble-content]:bg-primary *:data-[snug=bubble-content]:text-primary-foreground [&>[data-snug=bubble-content]:is(button,a):hover]:bg-primary/80",
        secondary:
          "*:data-[snug=bubble-content]:bg-secondary *:data-[snug=bubble-content]:text-secondary-foreground [&>[data-snug=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]",
        muted:
          "*:data-[snug=bubble-content]:bg-muted [&>[data-snug=bubble-content]:is(button,a):hover]:bg-[color-mix(in_oklch,var(--muted),var(--foreground)_5%)]",
        tinted:
          "*:data-[snug=bubble-content]:bg-[oklch(from_var(--primary)_0.93_calc(c*0.4)_h)] *:data-[snug=bubble-content]:text-foreground dark:*:data-[snug=bubble-content]:bg-[oklch(from_var(--primary)_0.3_calc(c*0.4)_h)] [&>[data-snug=bubble-content]:is(button,a):hover]:bg-[oklch(from_var(--primary)_0.88_calc(c*0.5)_h)] dark:[&>[data-snug=bubble-content]:is(button,a):hover]:bg-[oklch(from_var(--primary)_0.35_calc(c*0.5)_h)]",
        outline:
          "*:data-[snug=bubble-content]:surface [&>[data-snug=bubble-content]:is(button,a):hover]:bg-muted [&>[data-snug=bubble-content]:is(button,a):hover]:text-foreground dark:[&>[data-snug=bubble-content]:is(button,a):hover]:bg-input/30",
        ghost:
          "border-none *:data-[snug=bubble-content]:rounded-none *:data-[snug=bubble-content]:bg-transparent *:data-[snug=bubble-content]:p-0 [&>[data-snug=bubble-content]:is(button,a):hover]:bg-muted [&>[data-snug=bubble-content]:is(button,a):hover]:text-foreground dark:[&>[data-snug=bubble-content]:is(button,a):hover]:bg-foreground/5",
        destructive:
          "*:data-[snug=bubble-content]:bg-destructive/10 *:data-[snug=bubble-content]:text-destructive dark:*:data-[snug=bubble-content]:bg-destructive/20 [&>[data-snug=bubble-content]:is(button,a):hover]:bg-destructive/20 dark:[&>[data-snug=bubble-content]:is(button,a):hover]:bg-destructive/30",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Bubble({
  variant = "default",
  align = "start",
  className,
  look,
  motion,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bubbleVariants> & {
    align?: "start" | "end"
  } & { look?: Look; motion?: Motion }) {
  return (
    <div
      data-snug="bubble"
      data-look={look}
      data-motion={motion}
      data-variant={variant}
      data-align={align}
      className={cn(bubbleVariants({ variant }), className)}
      {...props}
    />
  )
}

function BubbleContent({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "w-fit max-w-full min-w-0 overflow-hidden rounded-[20px] px-3.5 py-2 text-[15px] leading-relaxed wrap-break-word group-data-[align=end]/bubble:self-end [button]:text-start [button,a]:transition-colors [button,a]:outline-none [button,a]:[button,a]:focus-visible:ring-2 [button,a]:focus-visible:ring-ring",
          className
        ),
      },
      props
    ),
    render,
    state: {
      snug: "bubble-content",
    },
  })
}

const bubbleReactionsVariants = cva(
  "absolute z-10 flex w-fit shrink-0 items-center justify-center gap-1 rounded-full floating px-2 py-0.5 text-sm has-[button]:p-0",
  {
    variants: {
      side: {
        top: "top-0 -translate-y-3/4",
        bottom: "bottom-0 translate-y-3/4",
      },
      align: {
        start: "start-3",
        end: "end-3",
      },
    },
    defaultVariants: {
      side: "bottom",
      align: "end",
    },
  }
)

function BubbleReactions({
  side = "bottom",
  align = "end",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "end"
  side?: "top" | "bottom"
}) {
  return (
    <div
      data-snug="bubble-reactions"
      data-align={align}
      data-side={side}
      className={cn(bubbleReactionsVariants({ side, align }), className)}
      {...props}
    />
  )
}

export { BubbleGroup, Bubble, BubbleContent, BubbleReactions }
