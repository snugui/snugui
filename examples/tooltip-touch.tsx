"use client"

import { InfoIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTrigger,
} from "@/components/snug/popover"

function Hint({ about, children }: { about: string; children: string }) {
  return (
    <Popover>
      <PopoverTrigger
        openOnHover
        delay={200}
        closeDelay={100}
        render={
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={`About ${about}`}
            className="pointer-coarse:after:absolute pointer-coarse:after:-inset-2.5"
          />
        }
      >
        <InfoIcon />
      </PopoverTrigger>
      <PopoverContent
        side="top"
        aria-label={`About ${about}`}
        className="w-auto max-w-60 px-3 py-2"
      >
        <PopoverDescription className="text-balance">
          {children}
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  )
}

export default function Example() {
  return (
    <dl className="grid w-full max-w-64 grid-cols-[1fr_auto] items-center gap-y-3 text-sm">
      <dt className="flex items-center gap-1">
        Delivery
        <Hint about="delivery">Free when you order for $40 or more.</Hint>
      </dt>
      <dd className="tabular-nums">$4.90</dd>
      <dt className="flex items-center gap-1">
        Deposit
        <Hint about="the deposit">You get it back with the empty bottles.</Hint>
      </dt>
      <dd className="tabular-nums">$1.20</dd>
    </dl>
  )
}
