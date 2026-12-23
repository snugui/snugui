import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

function Skeleton({
  className,
  motion,
  ...props
}: React.ComponentProps<"div"> & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <div
      data-snug="skeleton"
      className={cn(
        "animate-pulse rounded-lg bg-foreground/6 motion-reduce:animate-none",
        className
      )}
      data-motion={motion}
      {...props}
    />
  )
}

export { Skeleton }
