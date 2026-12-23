"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/snug/input-group"

export default function Example() {
  return (
    <InputGroup className="w-full max-w-sm">
      <InputGroupInput aria-label="Code" placeholder="Your code" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="xs" variant="secondary">
          Use it
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
