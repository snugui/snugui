"use client"

import * as React from "react"

import { MaskedInput } from "@/components/snug/masked-input"

/** How long an IBAN is in each country you pay to. */
const lengths: Record<string, number> = {
  AT: 20,
  BE: 16,
  CH: 21,
  DE: 22,
  ES: 24,
  FR: 27,
  GB: 22,
  IT: 27,
  NL: 18,
  PT: 25,
}
const names = new Intl.DisplayNames("en", { type: "region" })

/** Groups of four, and only as many as the country has. */
const ibanMask = (plain: string) =>
  `AA00${"*".repeat((lengths[plain.slice(0, 2)] ?? 22) - 4)}`
    .replace(/.{4}/g, "$& ")
    .trim()

/** The two digits after the country are a sum over all the others. */
function isIban(plain: string) {
  const turned = plain.slice(4) + plain.slice(0, 4)
  const digits = turned.replace(/[A-Z]/g, (letter) =>
    String(letter.charCodeAt(0) - 55)
  )
  return BigInt(digits) % BigInt(97) === BigInt(1)
}

export default function Example() {
  const [iban, setIban] = React.useState({ plain: "", complete: false })
  const country = iban.plain.slice(0, 2)
  return (
    <MaskedInput
      className="w-full max-w-sm"
      label="IBAN"
      mask={ibanMask}
      onValueChange={(plain, { complete }) => setIban({ plain, complete })}
      error={
        country.length === 2 && !lengths[country]
          ? "We can't pay to this country yet"
          : iban.complete && !isIban(iban.plain)
            ? "Check the IBAN for a typo"
            : undefined
      }
      trailing={
        lengths[country] && (
          <span className="text-sm text-muted-foreground">
            {names.of(country)}
          </span>
        )
      }
    />
  )
}
