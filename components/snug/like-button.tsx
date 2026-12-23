"use client"

import * as React from "react"
import { HeartIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { AnimatedNumber } from "@/components/snug/animated-number"
import { useValue } from "@/components/snug/hooks/use-value"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type LikeButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "children" | "onClick" | "value"
> & {
  /** How many other people like it. */
  others?: number
  liked?: boolean
  defaultLiked?: boolean
  /** Throw when it didn't work, and it goes back by itself. */
  onLike?: (liked: boolean) => Promise<void> | void
}

/** Answers at once, and tells your server after. */
function LikeButton({
  others,
  liked: given,
  defaultLiked = false,
  onLike,
  variant = "ghost",
  className,
  motion,
  ...props
}: LikeButtonProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const [liked, setLiked] = useValue(given, defaultLiked)
  const [burst, setBurst] = React.useState(0)
  return (
    <Button
      data-snug="like-button"
      variant={variant}
      aria-pressed={liked}
      aria-label={
        others === undefined ? "Like" : `Like, ${others + Number(liked)} so far`
      }
      onClick={async () => {
        if (!liked) setBurst((now) => now + 1)
        setLiked(!liked)
        try {
          await onLike?.(!liked)
        } catch {
          setLiked(liked)
        }
      }}
      className={cn("px-3", className)}
      data-motion={motion}
      {...props}
    >
      <span className="relative grid place-items-center">
        {burst > 0 && (
          <span
            key={burst}
            aria-hidden
            className="absolute size-4 animate-[burst_calc(520ms*var(--lively,0))_ease-out_both] rounded-full"
          />
        )}
        <HeartIcon
          className={cn(
            "transition-[fill,color,scale] duration-300 ease-(--ease-answer,ease-out) motion-reduce:transition-none",
            liked && "scale-110 fill-(--negative-fill) text-(--negative-fill)"
          )}
        />
      </span>
      {others !== undefined && (
        <AnimatedNumber
          value={others + Number(liked)}
          format={{ notation: "compact" }}
        />
      )}
    </Button>
  )
}

export { LikeButton, type LikeButtonProps }
