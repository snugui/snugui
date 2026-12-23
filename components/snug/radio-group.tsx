"use client"

import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "cn"
import { useResetKey } from "@/components/snug/hooks/use-value"
import type { Motion } from "@/components/snug/lib/motion"

function RadioGroup({
  className,
  motion,
  ref,
  ...props
}: RadioGroupPrimitive.Props & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const [round, root] = useResetKey(ref)
  return (
    <RadioGroupPrimitive
      key={round}
      ref={root}
      data-snug="radio-group"
      className={cn("grid w-full gap-3", className)}
      data-motion={motion}
      {...props}
    />
  )
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-snug="radio-group-item"
      className={cn(
        "group/radio-group-item peer relative flex aspect-square size-5 shrink-0 rounded-full bg-foreground/[0.045] shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_24%,transparent)] transition-[background-color,box-shadow] duration-150 outline-none after:absolute after:-inset-2.5 hover:shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_42%,transparent)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-invalid:shadow-[inset_0_0_0_1.5px_var(--negative-fill)] motion-reduce:transition-none data-checked:bg-primary data-checked:shadow-none data-disabled:pointer-events-none data-disabled:opacity-45",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-snug="radio-group-indicator"
        className="flex size-5 items-center justify-center"
      >
        <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 animate-in rounded-full bg-primary-foreground duration-150 zoom-in-50 motion-reduce:animate-none" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }
