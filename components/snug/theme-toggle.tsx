"use client"

import * as React from "react"
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

import { hiddenInput, inputFocus } from "@/components/snug/choice-group"
import { useInBrowser } from "@/components/snug/hooks/use-browser"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

const ways = [
  { value: "light", label: "Light", icon: <SunIcon /> },
  { value: "dark", label: "Dark", icon: <MoonIcon /> },
  { value: "system", label: "Like my device", icon: <MonitorIcon /> },
]

/** Light, dark, or whatever the device does. */
function ThemeToggle({
  className,
  motion,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const { theme, setTheme } = useTheme()
  const name = React.useId()
  // The server can't know, so nothing is picked until the page is awake.
  const awake = useInBrowser()
  const at = awake ? ways.findIndex((way) => way.value === theme) : -1
  return (
    <div
      data-snug="theme-toggle"
      role="radiogroup"
      aria-label="Colors"
      className={cn(
        "relative inline-flex rounded-full bg-foreground/5 p-1",
        className
      )}
      data-motion={motion}
      {...props}
    >
      <span
        aria-hidden
        style={{
          translate: `calc(${Math.max(0, at) * 100}% * var(--dir, 1)) 0`,
        }}
        className={cn(
          "absolute start-1 top-1 size-8 rounded-full lifted transition-[translate,opacity] duration-300 ease-snug motion-reduce:transition-none",
          at < 0 && "opacity-0"
        )}
      />
      {ways.map((way, index) => (
        <label
          key={way.value}
          title={way.label}
          className={cn(
            "relative grid size-8 place-items-center rounded-full transition-colors duration-200 [&_svg]:size-4",
            inputFocus,
            index === at ? "text-foreground" : "text-muted-foreground"
          )}
        >
          <input
            type="radio"
            name={name}
            value={way.value}
            checked={index === at}
            aria-label={way.label}
            onChange={() => setTheme(way.value)}
            className={hiddenInput}
          />
          {way.icon}
        </label>
      ))}
    </div>
  )
}

export { ThemeToggle }
