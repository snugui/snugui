"use client"

import * as React from "react"
import { CheckIcon, ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/snug/dropdown-menu"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type SplitButtonOption = {
  id: string
  label: string
  description?: string
  onRun: () => Promise<void> | void
}

type SplitButtonProps = {
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  /** The first one is ready to press. */
  options: SplitButtonOption[]
  /** Remember what people pick, so next time it is one press. */
  onPick?: (id: string) => void
  variant?: "default" | "secondary"
  disabled?: boolean
  className?: string
}

/** One button for what you do most, and a small one for the other ways. */
function SplitButton({
  motion,
  options,
  onPick,
  variant = "default",
  disabled,
  className,
}: SplitButtonProps) {
  const [picked, setPicked] = React.useState(options[0]!.id)
  const [busy, setBusy] = React.useState(false)
  const way = options.find((one) => one.id === picked) ?? options[0]
  return (
    <div
      data-motion={motion}
      data-snug="split-button"
      className={cn("inline-flex", className)}
    >
      <Button
        variant={variant}
        disabled={disabled}
        loading={busy}
        className="rounded-e-none"
        onClick={async () => {
          setBusy(true)
          try {
            await way!.onRun()
          } finally {
            setBusy(false)
          }
        }}
      >
        {way!.label}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant={variant}
              size="icon"
              aria-label="Other ways"
              disabled={disabled || busy}
              className={cn(
                "w-8 rounded-s-none",
                variant === "default"
                  ? "ms-px"
                  : "-ms-px border-s border-foreground/8"
              )}
            />
          }
        >
          <ChevronDownIcon />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
          {options.map((one) => (
            <DropdownMenuItem
              key={one.id}
              className="items-start"
              onClick={() => {
                setPicked(one.id)
                onPick?.(one.id)
              }}
            >
              <CheckIcon
                className={cn("mt-0.5", one.id !== way!.id && "invisible")}
              />
              <span>
                <span className="block font-medium">{one.label}</span>
                {one.description && (
                  <span className="block text-muted-foreground">
                    {one.description}
                  </span>
                )}
              </span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { SplitButton, type SplitButtonProps, type SplitButtonOption }
