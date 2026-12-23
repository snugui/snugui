import { PlusIcon } from "lucide-react"

import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="lg">Large</Button>
      <Button>Normal</Button>
      <Button size="sm">Small</Button>
      <Button size="icon" variant="secondary" aria-label="Add">
        <PlusIcon />
      </Button>
      <Button disabled>Not yet</Button>
    </div>
  )
}
