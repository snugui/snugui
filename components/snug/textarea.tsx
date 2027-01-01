import * as React from "react"
import { cn } from "cn"
import type { FieldShape, FieldSize, Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"

function Textarea({
  className,
  look,
  field,
  fieldSize,
  motion,
  ...props
}: React.ComponentProps<"textarea"> & {
  look?: Look
  field?: FieldShape
  fieldSize?: FieldSize
  motion?: Motion
}) {
  return (
    <textarea
      data-snug="textarea"
      data-look={look}
      data-field={field}
      data-field-size={fieldSize}
      data-motion={motion}
      className={cn(
        "flex field-sizing-content min-h-20 w-full rounded-xl well px-3.5 py-2.5 text-base leading-relaxed transition-[background-color,box-shadow] duration-150 outline-none placeholder:text-muted-foreground focus-visible:lifted disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:bg-[oklch(0.65_0.17_30/0.1)] motion-reduce:transition-none md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
