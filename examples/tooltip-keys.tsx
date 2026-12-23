"use client"

import { SearchIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { Kbd } from "@/components/snug/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/snug/tooltip"

export default function Example() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button variant="secondary" size="icon" aria-label="Search" />
          }
        >
          <SearchIcon />
        </TooltipTrigger>
        <TooltipContent>
          Search <Kbd>⌘K</Kbd>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
