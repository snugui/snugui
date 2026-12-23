import * as React from "react"

const query = "(max-width: 767px)"

function watch(changed: () => void) {
  const media = window.matchMedia(query)
  media.addEventListener("change", changed)
  return () => media.removeEventListener("change", changed)
}

export function useIsMobile() {
  return React.useSyncExternalStore(
    watch,
    () => window.matchMedia(query).matches,
    () => false
  )
}
