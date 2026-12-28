import * as React from "react"

/** Is the window this narrow? No on the server, and while the page wakes up. */
export function useIsMobile(widest = 767) {
  const query = `(max-width: ${widest}px)`
  const watch = React.useCallback(
    (changed: () => void) => {
      const media = window.matchMedia(query)
      media.addEventListener("change", changed)
      return () => media.removeEventListener("change", changed)
    },
    [query]
  )
  return React.useSyncExternalStore(
    watch,
    () => window.matchMedia(query).matches,
    () => false
  )
}
