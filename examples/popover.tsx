"use client"

import { Button } from "@/components/snug/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/snug/popover"

export default function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary" />}>
        Usage
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>80% used</PopoverTitle>
          <PopoverDescription>
            Your limit starts again on July 1.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  )
}
