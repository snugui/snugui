"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "cn"
import { useResetKey } from "@/components/snug/hooks/use-value"
import type { Motion } from "@/components/snug/lib/motion"

function Checkbox({
  className,
  motion,
  ref,
  ...props
}: CheckboxPrimitive.Root.Props & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const [round, root] = useResetKey(ref)
  return (
    <CheckboxPrimitive.Root
      key={round}
      ref={root}
      data-snug="checkbox"
      className={cn(
        "peer relative flex size-5 shrink-0 items-center justify-center rounded-[7px] bg-foreground/[0.045] shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_24%,transparent)] transition-[background-color,box-shadow,scale] duration-150 outline-none after:absolute after:-inset-2.5 hover:shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_42%,transparent)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-92 aria-invalid:shadow-[inset_0_0_0_1.5px_var(--negative-fill)] data-indeterminate:bg-primary data-indeterminate:text-primary-foreground data-indeterminate:shadow-none motion-reduce:transition-none data-checked:bg-primary data-checked:text-primary-foreground data-checked:shadow-none data-disabled:pointer-events-none data-disabled:opacity-45",
        className
      )}
      data-motion={motion}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-snug="checkbox-indicator"
        className="group/tick grid place-content-center"
      >
        {/* The tick is drawn as if by hand. A dash means only some are picked. */}
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-3.5"
        >
          <path
            d="M3.5 8.5l3 3 6-7"
            pathLength="1"
            className="animate-[draw_0.22s_ease-out] [stroke-dasharray:1] group-data-indeterminate/tick:hidden motion-reduce:animate-none"
          />
          <path
            d="M4 8h8"
            className="hidden group-data-indeterminate/tick:block"
          />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
