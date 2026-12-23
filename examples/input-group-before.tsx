"use client"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/snug/input-group"

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-3">
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Website" placeholder="example.com" />
      </InputGroup>
      <InputGroup>
        <InputGroupInput aria-label="Timeout" defaultValue="250" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>ms</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
