import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { ButtonGroup } from "@/components/snug/button-group"

export default function Example() {
  return (
    <ButtonGroup>
      <Button variant="secondary">Publish</Button>
      <Button variant="secondary" size="icon" aria-label="More ways">
        <ChevronDownIcon />
      </Button>
    </ButtonGroup>
  )
}
