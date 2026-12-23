import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Separator } from "@/components/snug/separator"
import type { Motion } from "@/components/snug/lib/motion"

const buttonGroupVariants = cva(
  "flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 has-[>[data-snug=button-group]]:gap-2 has-[select[aria-hidden=true]:last-child]:[&>[data-snug=select-trigger]:last-of-type]:rounded-e-lg [&>[data-snug=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
  {
    variants: {
      orientation: {
        horizontal:
          "*:data-snug:rounded-e-none [&>[data-snug]:not(:has(~[data-snug]))]:rounded-e-lg! [&>[data-snug]~[data-snug]]:rounded-s-none [&>[data-snug]~[data-snug]]:border-s-0",
        vertical:
          "flex-col *:data-snug:rounded-b-none [&>[data-snug]:not(:has(~[data-snug]))]:rounded-b-lg! [&>[data-snug]~[data-snug]]:rounded-t-none [&>[data-snug]~[data-snug]]:border-t-0",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  }
)

function ButtonGroup({
  className,
  orientation,
  motion,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof buttonGroupVariants> & {
    /** How lively it is. The nearest setting wins. */ motion?: Motion
  }) {
  return (
    <div
      role="group"
      data-snug="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupVariants({ orientation }), className)}
      data-motion={motion}
      {...props}
    />
  )
}

function ButtonGroupText({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex items-center gap-2 rounded-lg border bg-muted px-2.5 text-sm font-medium [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
          className
        ),
      },
      props
    ),
    render,
    state: {
      snug: "button-group-text",
    },
  })
}

function ButtonGroupSeparator({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-snug="button-group-separator"
      orientation={orientation}
      className={cn(
        "relative self-stretch bg-input data-horizontal:mx-px data-horizontal:w-auto data-vertical:my-px data-vertical:h-auto",
        className
      )}
      {...props}
    />
  )
}

export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
}
