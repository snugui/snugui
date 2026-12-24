import { CountryFlag } from "@/components/snug/country-flag"
import * as flags from "@/components/snug/lib/flags"

export default function Example() {
  return (
    <ul className="grid w-full max-w-3xl grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-x-2 gap-y-3">
      {Object.keys(flags).map((code) => (
        <li key={code} className="grid justify-items-center gap-1">
          <CountryFlag code={code} flags={flags} className="h-6 w-9 rounded" />
          <span className="text-xs text-muted-foreground">{code}</span>
        </li>
      ))}
    </ul>
  )
}
