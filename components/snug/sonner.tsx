"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import {
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
  OctagonXIcon,
  Loader2Icon,
} from "lucide-react"
import { cn } from "cn"

const button =
  "h-8! rounded-[9px]! px-3! text-[13px]! font-medium! text-foreground! pointer-coarse:h-10!"

/** Put it on the page once. Then `toast("Saved")` works from anywhere. */
const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "transparent",
          "--border-radius": "1rem",
          // Its own is the font of the computer, and not of your app.
          fontFamily: "inherit",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast:
            "floating! gap-2.5! px-4! py-3.5! text-sm! font-medium! [&_[data-description]]:font-normal! [&_[data-description]]:text-muted-foreground!",
          // Next to the first line, also when more words follow.
          icon: "mt-[2.5px]! self-start!",
          actionButton: cn(button, "bg-foreground/7! hover:bg-foreground/11!"),
          cancelButton: cn(button, "bg-transparent! hover:bg-foreground/5!"),
          // For `closeButton`. It stands in the row, after everything else.
          closeButton:
            "static! order-last! ms-auto! size-7! transform-none! rounded-[8px]! border-0! bg-transparent! text-muted-foreground! hover:bg-foreground/5! hover:text-foreground! [&_svg]:size-3.5! has-[~[data-button]]:ms-0!",
          success: "[&_[data-icon]]:text-(--positive-fill)",
          error: "[&_[data-icon]]:text-(--negative-fill)",
          warning: "[&_[data-icon]]:text-(--warning,var(--chart-3))",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
