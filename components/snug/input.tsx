import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"
import type { FieldShape, FieldSize, Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"

function Input({
  className,
  type,
  look,
  field,
  fieldSize,
  motion,
  ...props
}: React.ComponentProps<"input"> & {
  look?: Look
  field?: FieldShape
  fieldSize?: FieldSize
  motion?: Motion
}) {
  return (
    <InputPrimitive
      type={type}
      data-snug="input"
      data-look={look}
      data-field={field}
      data-field-size={fieldSize}
      data-motion={motion}
      className={cn(
        "h-9 w-full min-w-0 rounded-lg well px-3 text-base transition-[background-color,box-shadow] duration-150 outline-none file:me-3 file:h-full file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground hover:bg-[color-mix(in_oklab,var(--look-well,transparent),var(--foreground)_6.5%)] focus-visible:lifted disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:bg-[oklch(0.65_0.17_30/0.1)] motion-reduce:transition-none md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Input }
