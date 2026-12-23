"use client"

import * as React from "react"
import { ThemeProvider as Provider } from "next-themes"

/** Light and dark. It follows the computer, until somebody picks one. */
export function ThemeProvider(props: React.ComponentProps<typeof Provider>) {
  return (
    <Provider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      {...props}
    />
  )
}
