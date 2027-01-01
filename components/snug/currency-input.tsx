"use client"

import * as React from "react"
import { MinusIcon, PlusIcon } from "lucide-react"

import {
  FieldBox,
  FieldChoice,
  inputProps,
  inputStyle,
  useUnread,
} from "@/components/snug/field-box"
import { useLocale } from "@/components/snug/locale-provider"
import type { FieldOptions } from "@/components/snug/text-field"
import { useValue } from "@/components/snug/hooks/use-value"
import {
  currencySign,
  keepNumber,
  readNumber,
} from "@/components/snug/lib/locale"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type CurrencyInputProps = FieldOptions & {
  value?: number | null
  defaultValue?: number | null
  onValueChange?: (value: number | null) => void
  /** Three letters, like "EUR". Comes from the LocaleProvider if left out. */
  currency?: string
  /** Shown before the number, for amounts that aren't money. */
  symbol?: string
  /** Shown after the number, e.g. "a month". */
  unit?: string
  /** Amounts people often pick. */
  presets?: number[]
  /** How much plus and minus change it. */
  step?: number
  min?: number
  max?: number
  /** Decimal places allowed. */
  decimals?: number
}

const write = (value: number, decimals: number, locale: string) =>
  value.toLocaleString(locale, {
    maximumFractionDigits: decimals,
    // $4.50 needs both, while $4 needs neither.
    minimumFractionDigits: Number.isInteger(value) ? 0 : decimals,
  })

/** For money and other amounts. Type it, step it, or pick a quick one. */
function CurrencyInput({
  label,
  error,
  look,
  field,
  fieldSize,
  className,
  id,
  disabled,
  name,
  value: given,
  defaultValue = null,
  onValueChange,
  currency: givenCurrency,
  symbol: givenSymbol,
  unit,
  presets = [],
  step = 1,
  min = 0,
  max = Infinity,
  decimals: givenDecimals,
  placeholder = "0",
  motion,
  ...props
}: CurrencyInputProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const { locale, currency: ownCurrency } = useLocale()
  const currency = givenCurrency ?? ownCurrency
  // Some places write the sign after the number: "48 €".
  const { symbol, before } =
    givenSymbol === undefined
      ? currencySign(locale, currency)
      : { symbol: givenSymbol, before: true }
  // Yen have no cents.
  const decimals =
    givenDecimals ??
    (givenSymbol === undefined
      ? new Intl.NumberFormat(locale, {
          style: "currency",
          currency,
        }).resolvedOptions().maximumFractionDigits
      : 2) ??
    2
  const own = React.useId()
  const inputId = id ?? own
  const [text, setText] = React.useState<string | null>(null)
  const [value, setValue, root] = useValue(
    given,
    defaultValue,
    onValueChange,
    () => setText(null),
    true
  )

  const show = (amount: number) => write(amount, decimals, locale)
  const say = (amount: number) =>
    before ? `${symbol}${show(amount)}` : `${show(amount)} ${symbol}`
  const fit = (amount: number) => {
    const size = 10 ** decimals
    return Math.round(Math.min(max, Math.max(min, amount)) * size) / size
  }
  const set = (amount: number) => {
    setValue(fit(amount))
    setText(null)
  }
  const outside =
    value !== null && value > max
      ? `${label} can be ${say(max)} at most`
      : value !== null && value < min
        ? `${label} has to be at least ${say(min)}`
        : undefined
  useUnread(inputId, outside)
  const problem = error ?? outside
  const written = text ?? (value === null ? "" : show(value))

  return (
    <FieldBox
      ref={root}
      label={label}
      inputId={inputId}
      required={props.required}
      error={problem}
      disabled={disabled}
      look={look}
      field={field}
      fieldSize={fieldSize}
      className={className}
      trailing={[
        { title: "Less", Icon: MinusIcon, by: -step, end: min },
        { title: "More", Icon: PlusIcon, by: step, end: max },
      ].map(({ title, Icon, by, end }) => (
        <button
          key={title}
          type="button"
          // The arrow keys do the same from inside the field.
          tabIndex={-1}
          aria-label={`${title}, ${label}`}
          disabled={disabled || value === end}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => set((value ?? 0) + by)}
          className="grid size-9 place-items-center self-end rounded-full bg-foreground/6 transition-colors hover:bg-foreground/10 active:bg-foreground/14 disabled:opacity-35 pointer-coarse:size-10"
        >
          <Icon className="size-4" />
        </button>
      ))}
      answer={
        presets.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {presets.map((amount) => (
              <FieldChoice
                key={amount}
                selected={amount === value}
                onClick={() => set(amount)}
              >
                {say(amount)}
              </FieldChoice>
            ))}
          </div>
        )
      }
    >
      <div className="flex items-baseline text-2xl font-medium tracking-[-0.035em] tabular-nums">
        {before && (
          <span aria-hidden className="text-muted-foreground">
            {symbol}
          </span>
        )}
        {/* The hidden words make the input exactly as wide as its number. */}
        <span className="relative min-w-0">
          <span
            aria-hidden
            className="invisible block h-8 pe-0.5 whitespace-pre"
          >
            {written || placeholder}
          </span>
          <input
            data-motion={motion}
            {...props}
            {...inputProps(inputId, problem, disabled)}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder={placeholder}
            value={written}
            onFocus={(event) => event.currentTarget.select()}
            onChange={(event) => {
              const next = keepNumber(event.target.value)
              const plain = readNumber(next, locale)
              if (!plain) {
                setText("")
                return setValue(null)
              }
              const places = decimals ? `(\\.\\d{0,${decimals}})?` : ""
              if (!new RegExp(`^-?\\d*${places}$`).test(plain)) return
              if (min >= 0 && plain.startsWith("-")) return
              setText(next)
              const amount = Number(plain)
              if (/\d/.test(plain) && !Number.isNaN(amount)) setValue(amount)
            }}
            onBlur={() => setText(null)}
            onKeyDown={(event) => {
              const by = { ArrowUp: step, ArrowDown: -step }[event.key]
              if (!by) return
              event.preventDefault()
              set((value ?? 0) + by)
            }}
            className={cn(
              inputStyle,
              "absolute inset-0 h-8 text-2xl tracking-[-0.035em] tabular-nums placeholder:tracking-[-0.035em]"
            )}
          />
        </span>
        {!before && (
          <span aria-hidden className="ms-1.5 text-muted-foreground">
            {symbol}
          </span>
        )}
        {unit && (
          <span className="ms-2 truncate text-sm font-normal tracking-normal text-muted-foreground">
            {unit}
          </span>
        )}
      </div>
      {name && (
        <input
          type="hidden"
          disabled={disabled}
          name={name}
          value={value ?? ""}
        />
      )}
    </FieldBox>
  )
}

export { CurrencyInput, type CurrencyInputProps }
