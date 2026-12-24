import { CountryFlag } from "@/components/snug/country-flag"
import { CH, EU, GB, IN, US } from "@/components/snug/lib/flags"

const accounts = [
  { code: "EU", currency: "Euro", amount: "€12,480.00" },
  { code: "US", currency: "US dollar", amount: "$3,150.20" },
  { code: "GB", currency: "British pound", amount: "£940.75" },
  { code: "CH", currency: "Swiss franc", amount: "CHF 610.00" },
  { code: "IN", currency: "Indian rupee", amount: "₹48,200.00" },
]

export default function Example() {
  return (
    <ul className="w-full max-w-xs">
      {accounts.map(({ code, currency, amount }) => (
        <li key={code} className="flex h-14 items-center gap-3.5">
          <CountryFlag
            code={code}
            flags={{ CH, EU, GB, IN, US }}
            className="size-8 rounded-full"
          />
          <span className="flex-1 font-medium">{currency}</span>
          <span className="tabular-nums">{amount}</span>
        </li>
      ))}
    </ul>
  )
}
