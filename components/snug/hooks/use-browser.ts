import * as React from "react"

const never = () => () => {}
const two = (number: number) => String(number).padStart(2, "0")
const day = (now: Date) =>
  `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`

/** No on the server and while the page wakes up, then yes. */
export const useInBrowser = () =>
  React.useSyncExternalStore(
    never,
    () => true,
    () => false
  )

/**
 * Today, like "2026-06-16", for the person who is looking. A server can be in
 * another country, so there it is empty.
 */
export const useToday = (given?: string) =>
  React.useSyncExternalStore(
    never,
    () => given ?? day(new Date()),
    () => given ?? ""
  )

const everyMinute = (tell: () => void) => {
  // Often, as a laptop that wakes up is late. Only a new minute draws again.
  const timer = setInterval(tell, 5000)
  return () => clearInterval(timer)
}

/**
 * The minute it is now, counted from 1970. It moves on by itself. A server is
 * in another place and another moment, so there it is 0.
 */
export const useMinute = () =>
  React.useSyncExternalStore(
    everyMinute,
    () => Math.floor(Date.now() / 60_000),
    () => 0
  )
