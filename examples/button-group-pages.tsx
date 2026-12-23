"use client"

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { ButtonGroup } from "@/components/snug/button-group"

export default function Example() {
  return (
    <ButtonGroup>
      <Button variant="secondary" size="icon" aria-label="Back">
        <ChevronLeftIcon />
      </Button>
      <Button variant="secondary">Today</Button>
      <Button variant="secondary" size="icon" aria-label="Forward">
        <ChevronRightIcon />
      </Button>
    </ButtonGroup>
  )
}
