import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full px-2.5 text-xs font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-foreground/7 text-foreground [a]:hover:bg-foreground/11",
        /** For the one that matters most. */
        solid: "bg-primary text-primary-foreground [a]:hover:bg-primary/85",
        secondary: "bg-foreground/7 text-foreground [a]:hover:bg-foreground/11",
        positive: "bg-(--positive-fill)/13 text-positive",
        warning:
          "bg-(--warning,var(--chart-3))/20 text-[color-mix(in_oklab,var(--warning,var(--chart-3)),var(--foreground)_55%)]",
        destructive: "bg-(--negative-fill)/13 text-negative",
        outline: "control text-foreground",
        ghost: "px-0 text-muted-foreground",
        link: "px-0 text-foreground underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  render,
  look,
  motion,
  ...props
}: useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { look?: Look; motion?: Motion }) {
  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        ...(look && { "data-look": look }),
        ...(motion && { "data-motion": motion }),
        className: cn(badgeVariants({ variant }), className),
      },
      props
    ),
    render,
    state: {
      snug: "badge",
      variant,
    },
  })
}

export { Badge, badgeVariants }
