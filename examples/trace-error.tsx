"use client"

import { MailIcon, SearchIcon, CreditCardIcon } from "lucide-react"

import {
  Trace,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/snug/trace"

export default function Example() {
  return (
    <Trace className="w-full max-w-xs">
      <TraceLine>
        <TraceIcon>
          <SearchIcon />
        </TraceIcon>
        <TraceTitle>Found Emma&apos;s account</TraceTitle>
      </TraceLine>
      <TraceLine status="error">
        <TraceIcon>
          <CreditCardIcon />
        </TraceIcon>
        <TraceTitle>The billing API didn&apos;t answer</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <MailIcon />
        </TraceIcon>
        <TraceTitle>Reply to Emma</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
