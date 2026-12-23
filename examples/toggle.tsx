import { PinIcon } from "lucide-react"

import { Toggle } from "@/components/snug/toggle"

export default function Example() {
  return (
    <Toggle variant="outline" defaultPressed>
      <PinIcon /> Pin
    </Toggle>
  )
}
