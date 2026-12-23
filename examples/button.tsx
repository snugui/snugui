import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>
        Continue <ArrowRightIcon data-icon="inline-end" />
      </Button>
      <Button variant="secondary">Preview</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="destructive">Delete</Button>
    </div>
  )
}
