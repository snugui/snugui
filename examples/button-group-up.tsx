"use client"

import { MinusIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { ButtonGroup } from "@/components/snug/button-group"

export default function Example() {
  return (
    <ButtonGroup orientation="vertical">
      <Button variant="secondary" size="icon" aria-label="Closer">
        <PlusIcon />
      </Button>
      <Button variant="secondary" size="icon" aria-label="Further away">
        <MinusIcon />
      </Button>
    </ButtonGroup>
  )
}
