import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

function AspectRatio({
  ratio,
  className,
  motion,
  ...props
}: React.ComponentProps<"div"> & { ratio: number } & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  return (
    <div
      data-snug="aspect-ratio"
      style={
        {
          "--ratio": ratio,
        } as React.CSSProperties
      }
      className={cn("relative aspect-(--ratio)", className)}
      data-motion={motion}
      {...props}
    />
  )
}

export { AspectRatio }
