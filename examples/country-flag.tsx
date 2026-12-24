import { CountryFlag } from "@/components/snug/country-flag"
import { DE, FR, JP, PT } from "@/components/snug/lib/flags"

const visits = [
  { code: "PT", country: "Portugal", people: 412 },
  { code: "DE", country: "Germany", people: 268 },
  { code: "FR", country: "France", people: 190 },
  { code: "JP", country: "Japan", people: 74 },
  // The network didn't say where these are.
  { code: "?", country: "Not known", people: 31 },
]

export default function Example() {
  return (
    <ul className="w-full max-w-xs text-sm">
      {visits.map(({ code, country, people }) => (
        <li key={code} className="flex h-10 items-center gap-3">
          <CountryFlag code={code} flags={{ DE, FR, JP, PT }} />
          <span className="flex-1 font-medium">{country}</span>
          <span className="text-muted-foreground tabular-nums">{people}</span>
        </li>
      ))}
    </ul>
  )
}
