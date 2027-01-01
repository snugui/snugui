"use client"

import * as React from "react"

import { CurrencyInput } from "@/components/snug/currency-input"
import { formatMoney } from "@/components/snug/lib/locale"

const price = 80

export default function Example() {
  const [percent, setPercent] = React.useState<number | null>(12.5)
  const fits = percent !== null && percent <= 100
  return (
    <div className="grid w-full max-w-sm gap-3">
      <CurrencyInput
        label="Discount in percent"
        symbol=""
        unit="%"
        max={100}
        decimals={1}
        step={5}
        value={percent}
        onValueChange={setPercent}
      />
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {fits
          ? `${formatMoney(price, "en-US", "USD")} becomes ${formatMoney(price * (1 - percent / 100), "en-US", "USD")}`
          : "Fill in a number from 0 to 100"}
      </p>
    </div>
  )
}
