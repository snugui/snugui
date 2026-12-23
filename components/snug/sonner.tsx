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
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast:
            "floating! gap-2.5! px-4! py-3.5! text-sm! font-medium! [&_[data-description]]:font-normal! [&_[data-description]]:text-muted-foreground!",
          actionButton:
            "h-8! rounded-[9px]! bg-foreground/7! px-3! text-[13px]! font-medium! text-foreground! hover:bg-foreground/11!",
          success: "[&_[data-icon]]:text-(--positive-fill)",
          error: "[&_[data-icon]]:text-(--negative-fill)",
          warning: "[&_[data-icon]]:text-chart-3",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
