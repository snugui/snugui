"use client"

import { Button } from "@/components/snug/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/snug/tooltip"

export default function Example() {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap justify-center gap-2">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger render={<Button variant="secondary" />}>
              {side}
            </TooltipTrigger>
            <TooltipContent side={side}>I&apos;m on the {side}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}
