/**
 * The one place where the kit knows about Next.js. On Vite, React Router or
 * something else, export the link of your router here, or a plain "a".
 */
import * as React from "react"
import NextLink from "next/link"

// Any text is fine as an address, also with typed routes turned on.
export const Link = NextLink as React.ComponentType<
  React.ComponentProps<"a"> & { href: string }
>
