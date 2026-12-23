"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"
import { useResetKey } from "@/components/snug/hooks/use-value"
import type { Motion } from "@/components/snug/lib/motion"

function Switch({
  className,
  size = "default",
  motion,
  ref,
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default"
} & { /** How lively it is. The nearest setting wins. */ motion?: Motion }) {
  const [round, root] = useResetKey(ref)
  return (
    <SwitchPrimitive.Root
      key={round}
      ref={root}
      data-snug="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full bg-foreground/14 p-0.5 transition-colors duration-200 outline-none after:absolute after:-inset-2 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-invalid:ring-2 aria-invalid:ring-(--negative-fill) data-[size=default]:h-6 data-[size=default]:w-10 data-[size=sm]:h-5 data-[size=sm]:w-8 motion-reduce:transition-none dark:bg-foreground/20 data-checked:bg-primary dark:data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-45",
        className
      )}
      data-motion={motion}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-snug="switch-thumb"
        className="pointer-events-none block rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.2),0_2px_6px_-1px_rgb(0_0_0/0.16)] transition-[translate,width] duration-200 ease-snug group-data-[size=default]/switch:h-5 group-data-[size=default]/switch:w-5 group-data-[size=default]/switch:group-active/switch:w-6 group-data-[size=sm]/switch:size-4 motion-reduce:transition-none group-data-[size=default]/switch:data-checked:translate-x-[calc(1rem*var(--dir,1))] group-data-[size=default]/switch:data-checked:group-active/switch:translate-x-[calc(0.75rem*var(--dir,1))] group-data-[size=sm]/switch:data-checked:translate-x-[calc(0.75rem*var(--dir,1))] dark:data-checked:bg-primary-foreground"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
