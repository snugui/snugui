import * as React from "react"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"

type NativeSelectProps = Omit<React.ComponentProps<"select">, "size"> & {
  size?: "sm" | "default"
}

function NativeSelect({
  className,
  size = "default",
  look,
  motion,
  ...props
}: NativeSelectProps & { look?: Look; motion?: Motion }) {
  return (
    <div
      className={cn(
        "group/native-select relative w-fit has-[select:disabled]:opacity-50",
        className
      )}
      data-snug="native-select-wrapper"
      data-look={look}
      data-motion={motion}
      data-size={size}
    >
      <select
        data-snug="native-select"
        data-size={size}
        className="h-9 w-full min-w-0 appearance-none rounded-lg control ps-3.5 pe-9 text-base font-medium transition-[background-color,box-shadow] outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none aria-invalid:bg-[oklch(0.65_0.17_30/0.1)] data-[size=sm]:h-8 md:text-sm"
        {...props}
      />
      <ChevronDownIcon
        className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground select-none"
        aria-hidden="true"
        data-snug="native-select-icon"
      />
    </div>
  )
}

function NativeSelectOption({
  className,
  ...props
}: React.ComponentProps<"option">) {
  return (
    <option
      data-snug="native-select-option"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  )
}

function NativeSelectOptGroup({
  className,
  ...props
}: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-snug="native-select-optgroup"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  )
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption }
