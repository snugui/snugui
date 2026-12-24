"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type CopyButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "onClick" | "children" | "loading" | "done"
> & {
  /** What ends up on the clipboard. A function is only asked after a press. */
  text: string | (() => string)
  /** Leave it out for only an icon. */
  children?: string
}

/** Copies, and says so in the same place. */
function CopyButton({
  text,
  children,
  variant = "ghost",
  size = children ? "sm" : "icon-sm",
  motion,
  ...props
}: CopyButtonProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const [state, setState] = React.useState<"copied" | "failed">()
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  const words =
    state === "copied"
      ? "Copied"
      : state === "failed"
        ? "Didn't work"
        : children
  return (
    <Button
      data-snug="copy-button"
      variant={variant}
      size={size}
      aria-label={children ? undefined : "Copy"}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(
            typeof text === "function" ? text() : text
          )
          setState("copied")
        } catch {
          setState("failed")
        }
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setState(undefined), 1800)
      }}
      data-motion={motion}
      {...props}
    >
      <span aria-hidden className="grid place-items-center">
        {[CopyIcon, CheckIcon].map((Icon, index) => (
          <Icon
            key={index}
            className={cn(
              "col-start-1 row-start-1 transition-[opacity,scale] duration-200 ease-snug motion-reduce:transition-none",
              (state === "copied") !== (index === 1) && "scale-60 opacity-0"
            )}
          />
        ))}
      </span>
      {children && words}
      <span role="status" className="sr-only">
        {state && words}
      </span>
    </Button>
  )
}

export { CopyButton, type CopyButtonProps }
