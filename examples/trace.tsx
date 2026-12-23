import { BookOpenIcon, SearchIcon } from "lucide-react"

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
        <TraceTitle>Looked at 36 new customers</TraceTitle>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <BookOpenIcon />
        </TraceIcon>
        <TraceTitle>Comparing June with May</TraceTitle>
      </TraceLine>
    </Trace>
  )
}
