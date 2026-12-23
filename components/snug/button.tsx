import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { CheckIcon } from "lucide-react"

import { Spinner } from "@/components/snug/spinner"
import { cn } from "cn"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"

// Hover and pressed are worked out from the main color, so changing --primary or
// --danger changes the whole button.
const filled =
  "shadow-[inset_0_1px_0_rgb(255_255_255/0.1),0_1px_2px_rgb(0_0_0/0.12),0_6px_12px_-6px_var(--button-glow)] active:shadow-none off:bg-foreground/7 off:text-foreground/40 off:shadow-none"

const white =
  "control text-foreground [text-decoration-line:var(--look-control-line,none)] decoration-foreground/25 underline-offset-[5px] hover:bg-[color-mix(in_oklab,var(--look-control,var(--raised)),var(--foreground)_4%)] active:bg-[color-mix(in_oklab,var(--look-control,var(--raised)),var(--foreground)_8%)] aria-expanded:bg-[color-mix(in_oklab,var(--look-control,var(--raised)),var(--foreground)_5%)] off:bg-transparent off:text-foreground/40"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center text-sm font-medium whitespace-nowrap outline-offset-2 outline-ring transition-[background-color,color,box-shadow,scale] duration-150 ease-out outline-none select-none focus-visible:outline-2 active:not-aria-[haspopup]:scale-[0.98] aria-busy:cursor-default aria-busy:active:scale-100! aria-invalid:ring-3 aria-invalid:ring-destructive/20 motion-reduce:transition-none motion-reduce:active:scale-100 off:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        /** The one main action on a screen. */
        default: cn(
          filled,
          "bg-primary text-primary-foreground [--button-glow:rgb(0_0_0/0.28)] hover:bg-[color-mix(in_oklab,var(--primary),var(--primary-foreground)_11%)] active:bg-[color-mix(in_oklab,var(--primary),black_18%)] dark:shadow-[0_1px_2px_rgb(0_0_0/0.4)]"
        ),
        /** Everything else that matters. */
        secondary: white,
        /** The same as secondary, for code that already uses this name. */
        outline: white,
        /** Only words until you point at it. */
        ghost:
          "text-foreground/75 hover:bg-foreground/5 hover:text-foreground active:bg-foreground/9 aria-expanded:bg-foreground/5 aria-expanded:text-foreground off:text-foreground/40",
        /** Deletes something. */
        destructive: cn(
          filled,
          "bg-danger text-white [--button-glow:color-mix(in_oklab,var(--danger),transparent_50%)] hover:bg-[color-mix(in_oklab,var(--danger),black_8%)] active:bg-[color-mix(in_oklab,var(--danger),black_18%)]"
        ),
        link: "text-foreground underline-offset-4 hover:underline active:scale-100! off:text-foreground/40",
      },
      size: {
        default:
          "h-9 gap-2 rounded-lg px-4 text-sm has-data-[icon=inline-end]:pe-3 has-data-[icon=inline-start]:ps-3 has-[>svg]:px-3.5",
        xs: "h-6 gap-1 rounded-md px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-[calc(var(--radius-lg)-1px)] px-3 text-[13px] has-[>svg]:px-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-11 gap-2 rounded-[calc(var(--radius-lg)+2px)] px-5 text-[15px] has-[>svg]:px-4.5",
        icon: "size-9 rounded-lg",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8 rounded-[calc(var(--radius-lg)-1px)]",
        "icon-lg":
          "size-11 rounded-[calc(var(--radius-lg)+2px)] [&_svg:not([class*='size-'])]:size-4.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    /** Shows a spinner and ignores clicks. */
    loading?: boolean
    /** Said beside the spinner, e.g. "Saving". */
    loadingText?: string
    /** Shows a tick once it has worked. */
    done?: boolean
    /** Said beside the tick, e.g. "Saved". */
    doneText?: string
  }

const layer =
  "col-start-1 row-start-1 flex items-center justify-center gap-[inherit]"

function Button({
  className,
  variant = "default",
  size = "default",
  loading,
  loadingText,
  done,
  doneText,
  disabled,
  children,
  look,
  motion,
  ...props
}: ButtonProps & { look?: Look; motion?: Motion }) {
  const now = loading ? "loading" : done ? "done" : "idle"
  // Every message takes up its space from the start, so the button never changes
  // size and nothing around it moves.
  const changes = loading !== undefined || done !== undefined

  return (
    <ButtonPrimitive
      data-snug="button"
      data-look={look}
      data-motion={motion}
      data-state={changes ? now : undefined}
      aria-busy={loading || undefined}
      // Ignores clicks while loading, but keeps the keyboard focus.
      disabled={disabled || loading}
      focusableWhenDisabled={loading}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {changes ? (
        <span aria-live="polite" className="grid gap-[inherit]">
          <span className={cn(layer, now !== "idle" && "invisible")}>
            {children}
          </span>
          <span className={cn(layer, now !== "loading" && "invisible")}>
            {now === "loading" && (
              <Spinner
                role={loadingText ? "presentation" : "status"}
                aria-label={loadingText ? undefined : "Loading"}
              />
            )}
            {now !== "loading" && <span className="size-4" />}
            {loadingText}
          </span>
          {(doneText || done !== undefined) && (
            <span className={cn(layer, now !== "done" && "invisible")}>
              <CheckIcon aria-label={doneText ? undefined : "Done"} />
              {doneText}
            </span>
          )}
        </span>
      ) : (
        children
      )}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants, type ButtonProps }
