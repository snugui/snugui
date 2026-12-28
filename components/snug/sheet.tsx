"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"
import { cn } from "cn"

import { Button } from "@/components/snug/button"
import { XIcon } from "lucide-react"
import type { Motion } from "@/components/snug/lib/motion"

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-snug="sheet" {...props} />
}

function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-snug="sheet-trigger" {...props} />
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-snug="sheet-close" {...props} />
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-snug="sheet-portal" {...props} />
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-snug="sheet-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/25 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:bg-black/60",
        className
      )}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  motion,
  ...props
}: SheetPrimitive.Popup.Props & {
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
} & { /** How lively it is. The nearest setting wins. */ motion?: Motion }) {
  return (
    <SheetPortal>
      <SheetOverlay data-motion={motion} />
      <SheetPrimitive.Popup
        data-snug="sheet-content"
        data-side={side}
        className={cn(
          // How far it comes in. With less motion it only fades.
          "[--slide:2.5rem] motion-reduce:[--slide:0rem]",
          "fixed z-50 flex max-h-[calc(100dvh-1rem)] flex-col gap-4 overflow-y-auto overscroll-contain rounded-3xl floating text-sm text-popover-foreground transition duration-300 ease-snug data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:inset-x-2 data-[side=bottom]:bottom-2 data-[side=bottom]:h-auto data-[side=bottom]:data-ending-style:translate-y-(--slide) data-[side=bottom]:data-starting-style:translate-y-(--slide) data-[side=left]:inset-y-2 data-[side=left]:left-2 data-[side=left]:w-[calc(100%-3.5rem)] data-[side=left]:data-ending-style:translate-x-[calc(var(--slide)*-1)] data-[side=left]:data-starting-style:translate-x-[calc(var(--slide)*-1)] data-[side=right]:inset-y-2 data-[side=right]:right-2 data-[side=right]:w-[calc(100%-3.5rem)] data-[side=right]:data-ending-style:translate-x-(--slide) data-[side=right]:data-starting-style:translate-x-(--slide) data-[side=top]:inset-x-2 data-[side=top]:top-2 data-[side=top]:h-auto data-[side=top]:data-ending-style:translate-y-[calc(var(--slide)*-1)] data-[side=top]:data-starting-style:translate-y-[calc(var(--slide)*-1)] motion-reduce:transition-opacity data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm",
          className
        )}
        data-motion={motion}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-snug="sheet-close"
            render={
              <Button
                variant="ghost"
                className="absolute end-4 top-4"
                size="icon-sm"
              />
            }
          >
            <XIcon />
            <span className="sr-only">Close</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="sheet-header"
      className={cn("flex flex-col gap-0.5 p-6 pb-0", className)}
      {...props}
    />
  )
}

/**
 * The part that scrolls when there is more than fits. The title and the buttons
 * around it stay in view.
 */
function SheetBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="sheet-body"
      className={cn(
        "-my-2 min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-2 outline-none supports-[animation-timeline:scroll()]:fade-y",
        className
      )}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-snug="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-6 pt-0", className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-snug="sheet-title"
      className={cn(
        "font-heading text-base font-medium text-foreground",
        className
      )}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-snug="sheet-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetBody,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
