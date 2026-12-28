"use client"

import * as React from "react"
import { DirectionProvider } from "@base-ui/react/direction-provider"

import {
  defaultLocale,
  formatMoney,
  readsRightToLeft,
  type LocaleSettings,
} from "@/components/snug/lib/locale"

const LocaleContext = React.createContext(defaultLocale)

type LocaleProviderProps = Partial<LocaleSettings> & {
  children: React.ReactNode
}

/**
 * Put it around your app once. Every number, price, date and calendar inside
 * is then written the way people there write it. For Arabic or Hebrew, also
 * write dir="rtl" on your html tag.
 */
function LocaleProvider({
  locale,
  currency,
  requiredMark,
  children,
}: LocaleProviderProps) {
  const above = React.useContext(LocaleContext)
  const value = React.useMemo(
    () => ({
      locale: locale ?? above.locale,
      currency: currency ?? above.currency,
      requiredMark: requiredMark ?? above.requiredMark,
    }),
    [locale, currency, requiredMark, above]
  )
  return (
    <LocaleContext value={value}>
      <DirectionProvider
        direction={readsRightToLeft(value.locale) ? "rtl" : "ltr"}
      >
        {children}
      </DirectionProvider>
    </LocaleContext>
  )
}

const useLocale = () => React.useContext(LocaleContext)

/** Writes prices like people there do: "$48" or "48 €". */
function useMoney() {
  const { locale, currency } = useLocale()
  return (value: number) => formatMoney(value, locale, currency)
}

export { LocaleProvider, useLocale, useMoney, type LocaleProviderProps }
