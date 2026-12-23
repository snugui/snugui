import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/snug/collapsible"

export default function Example() {
  return (
    <Collapsible defaultOpen className="w-full max-w-xs">
      <CollapsibleTrigger
        render={<Button variant="ghost" className="group/fold -ms-3.5" />}
      >
        Advanced settings
        <ChevronDownIcon className="transition-transform duration-200 group-aria-expanded/fold:rotate-180" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p className="pt-2 text-sm leading-6 text-muted-foreground">
          Set your own timeout, retries and region.
        </p>
      </CollapsibleContent>
    </Collapsible>
  )
}
