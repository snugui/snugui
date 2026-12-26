import * as React from "react"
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
  "group/button relative inline-flex shrink-0 items-center justify-center text-sm font-medium whitespace-nowrap outline-offset-2 outline-ring transition-[background-color,color,box-shadow,scale] duration-150 ease-out outline-none select-none focus-visible:outline-2 focus-visible:outline-solid active:not-aria-[haspopup]:scale-[0.98] in-[[data-snug=button-group],[data-snug=calendar]]:after:hidden aria-busy:cursor-default aria-busy:active:scale-100! aria-invalid:ring-3 aria-invalid:ring-destructive/20 motion-reduce:transition-none motion-reduce:active:scale-100 off:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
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
          "text-foreground/75 hover:bg-foreground/5 hover:text-foreground active:bg-foreground/9 aria-expanded:bg-foreground/5 aria-expanded:text-foreground off:bg-transparent off:text-foreground/40",
        /** Deletes something. */
        destructive: cn(
          filled,
          "bg-danger text-white [--button-glow:color-mix(in_oklab,var(--danger),transparent_50%)] hover:bg-[color-mix(in_oklab,var(--danger),black_8%)] active:bg-[color-mix(in_oklab,var(--danger),black_18%)]"
        ),
        link: "text-foreground underline-offset-4 hover:underline active:scale-100! off:text-foreground/40",
      },
      // A finger can miss by a little. On a touch screen the most used sizes
      // answer in 44 pixels, without looking any larger.
      size: {
        default:
          "h-9 gap-2 rounded-lg px-4 text-sm has-data-[icon=inline-end]:pe-3 has-data-[icon=inline-start]:ps-3 has-[>svg]:px-3.5 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1",
        xs: "h-6 gap-1 rounded-md px-2 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-[calc(var(--radius-lg)-1px)] px-3 text-[13px] has-[>svg]:px-2.5 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-11 gap-2 rounded-[calc(var(--radius-lg)+2px)] px-5 text-[15px] has-[>svg]:px-4.5",
        icon: "size-9 rounded-lg pointer-coarse:after:absolute pointer-coarse:after:-inset-1",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-8 rounded-[calc(var(--radius-lg)-1px)] pointer-coarse:after:absolute pointer-coarse:after:-inset-1.5",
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

type ButtonProps = Omit<ButtonPrimitive.Props, "disabled"> &
  VariantProps<typeof buttonVariants> & {
    /**
     * Turns it off. Write why instead of `true`, like "Add your email first",
     * and people see it when they point at the button, tap it or tab to it.
     */
    disabled?: boolean | string
    /** Shows a spinner and ignores clicks. */
    loading?: boolean
    /** Said beside the spinner, e.g. "Saving". */
    loadingText?: string
    /**
     * How much is done, from 0 to 100. While it is loading, the button fills up
     * and says the number behind `loadingText`. Start with 0, so there is room
     * for the number, or with `null` as long as nobody knows.
     */
    progress?: number | null
    /** Shows a tick once it has worked. */
    done?: boolean
    /** Said beside the tick, e.g. "Saved". */
    doneText?: string
  }

const layer =
  "col-start-1 row-start-1 flex items-center justify-center gap-[inherit] transition-[opacity,visibility] duration-150 motion-reduce:transition-none"
const hidden = "invisible opacity-0"

// Looks like a tooltip but is only CSS, so a page full of buttons stays light.
// It stays on the screen by itself, and goes below when there is no room above.
const reason =
  "pointer-events-none invisible absolute bottom-full z-50 mx-2 mb-1.5 w-max max-w-56 translate-y-1 rounded-[9px] bg-primary px-2.5 py-1.5 text-center text-xs font-medium text-balance whitespace-normal text-primary-foreground opacity-0 shadow-[0_8px_20px_-8px_rgb(0_0_0/0.4)] transition-[opacity,visibility,translate] duration-150 ease-snug [position-anchor:--off] [position-area:top] [position-try-fallbacks:flip-block] group-[:is(:hover,:focus-visible)]/button:visible group-[:is(:hover,:focus-visible)]/button:translate-y-0 group-[:is(:hover,:focus-visible)]/button:opacity-100 motion-reduce:transition-none supports-[position-area:top]:fixed supports-[position-area:top]:bottom-auto"

/**
 * A dark button is pale where it is still empty. Its words are there twice then,
 * each time in a color that can be read on that half. A light one only gets
 * darker, so once is enough.
 */
const dark: Record<string, { empty: string; full: string }> = {
  default: {
    empty: "bg-[color-mix(in_oklab,var(--primary)_14%,var(--background))]!",
    full: "bg-primary",
  },
  destructive: {
    empty: "bg-[color-mix(in_oklab,var(--danger)_16%,var(--background))]!",
    full: "bg-danger",
  },
}
const half =
  "pointer-events-none absolute inset-0 flex items-center justify-center rounded-[inherit] p-[inherit] transition-[clip-path,opacity] duration-[500ms,150ms] ease-snug motion-reduce:transition-none"
const upTo =
  "[clip-path:inset(0_calc(100%-var(--at))_0_0)] rtl:[clip-path:inset(0_0_0_calc(100%-var(--at)))]"
const from =
  "text-foreground [clip-path:inset(0_0_0_var(--at))] rtl:[clip-path:inset(0_var(--at)_0_0)]"
// The number takes the room of two digits, so the words in front stand still.
const digits =
  "inline-grid text-start tabular-nums before:invisible before:col-start-1 before:row-start-1 before:content-['00%'] *:col-start-1 *:row-start-1"

function Button({
  className,
  variant = "default",
  size = "default",
  loading,
  loadingText,
  progress,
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
  const why = !loading && typeof disabled === "string" && disabled
  const whyId = React.useId()
  const at = Math.floor(Math.min(100, Math.max(0, progress ?? 0)))
  const counting = now === "loading" && typeof progress === "number"
  const upToHere = { "--at": `${done ? 100 : at}%` } as React.CSSProperties
  const colors = dark[variant ?? "default"]
  // A button with only an icon is too small for a number, so it only fills up.
  const isIcon = !!size?.startsWith("icon")
  const words = counting && (
    <span className="transition-opacity duration-150 motion-reduce:transition-none starting:opacity-0">
      {isIcon ? (
        <Spinner role="presentation" aria-label={undefined} />
      ) : (
        <>
          {loadingText}{" "}
          <span className={digits}>
            <span className="w-0">{at}%</span>
          </span>
        </>
      )}
    </span>
  )

  return (
    <ButtonPrimitive
      data-snug="button"
      data-look={look}
      data-motion={motion}
      data-state={changes ? now : undefined}
      aria-busy={loading || undefined}
      aria-describedby={why ? whyId : undefined}
      // Ignores clicks, but keys can still get to one that is busy or says why.
      disabled={!!disabled || loading}
      focusableWhenDisabled={loading || !!why}
      className={cn(
        buttonVariants({ variant, size }),
        counting && colors?.empty,
        why &&
          "[anchor-name:--off] [anchor-scope:--off] off:pointer-events-auto off:[scale:none]!",
        className
      )}
      {...props}
    >
      {progress !== undefined && (
        <>
          <span
            aria-hidden
            style={upToHere}
            className={cn(
              half,
              upTo,
              colors?.full ?? "bg-foreground/12",
              !counting && !(done && colors) && "opacity-0"
            )}
          >
            {colors && words}
          </span>
          <span
            aria-hidden
            style={upToHere}
            className={cn(half, colors && from)}
          >
            {words}
          </span>
        </>
      )}
      {changes ? (
        <span aria-live="polite" className="relative grid gap-[inherit]">
          <span className={cn(layer, now !== "idle" && hidden)}>
            {children}
          </span>
          <span
            className={cn(layer, (now !== "loading" || counting) && hidden)}
          >
            {now === "loading" && (
              <Spinner
                role={loadingText ? "presentation" : "status"}
                aria-label={loadingText ? undefined : "Loading"}
              />
            )}
            {now !== "loading" && <span className="size-4" />}
            {loadingText}
          </span>
          {progress !== undefined && !isIcon && (
            // Room for the last number, also before it starts.
            <span aria-hidden className={cn(layer, "invisible tabular-nums")}>
              {loadingText} 100%
            </span>
          )}
          {counting && (
            // A step every quarter is enough for people who only hear it.
            <span className="sr-only">
              {loadingText ?? "Loading"} {Math.floor(at / 25) * 25}%
            </span>
          )}
          {(doneText || done !== undefined) && (
            <span className={cn(layer, now !== "done" && hidden)}>
              {/* The tick draws itself. */}
              <CheckIcon
                aria-label={doneText ? undefined : "Done"}
                className={cn(
                  "transition-[stroke-dashoffset] duration-300 ease-snug [stroke-dasharray:23] motion-reduce:transition-none",
                  now !== "done" && "[stroke-dashoffset:23]"
                )}
              />
              {doneText}
            </span>
          )}
        </span>
      ) : (
        children
      )}
      {why && (
        <span id={whyId} aria-hidden className={reason}>
          {why}
        </span>
      )}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants, type ButtonProps }
