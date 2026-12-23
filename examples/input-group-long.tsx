"use client"

import { ImageIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/snug/input-group"

export default function Example() {
  return (
    <InputGroup className="w-full max-w-sm">
      <InputGroupTextarea
        aria-label="Your answer"
        placeholder="Reply to Emma"
      />
      <InputGroupAddon align="block-end">
        <InputGroupButton size="icon-sm" aria-label="Add a photo">
          <ImageIcon />
        </InputGroupButton>
        <InputGroupButton size="sm" variant="default" className="ms-auto">
          Send
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  )
}
