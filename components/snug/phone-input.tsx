"use client"

import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import {
  FieldBox,
  inputProps,
  inputStyle,
  useUnread,
} from "@/components/snug/field-box"
import type { FieldOptions } from "@/components/snug/text-field"
import {
  countries,
  countryOf,
  dropHome,
  groupPhone,
  splitPhone,
} from "@/components/snug/lib/phone"
import { useInBrowser } from "@/components/snug/hooks/use-browser"
import { useBothRefs } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import { useLocale } from "@/components/snug/locale-provider"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type PhoneInputProps = FieldOptions & {
  /** With the country in front, like "+351912345678". */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Two letters, like "PT". Used until a number says otherwise. */
  country?: string
}

/** A phone number. Paste one with a plus, and it finds the country by itself. */
function PhoneInput({
  label,
  error,
  look,
  className,
  id,
  ref,
  disabled,
  name,
  value: given,
  defaultValue = "",
  onValueChange,
  country = "US",
  placeholder,
  motion,
  ...props
}: PhoneInputProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const own = React.useId()
  const inputId = id ?? own
  const input = React.useRef<HTMLInputElement>(null)
  const both = useBothRefs(input, ref)
  // Nothing until someone picks one, as yours can come in later.
  const [picked, setPicked] = React.useState<string>()
  // What starts with a plus, until it says which country it is.
  const [plus, setPlus] = React.useState<string>()
  // The 0 people write in front at home. It goes once they leave.
  const [home, setHome] = React.useState("")
  const [value, setValue, root] = useValue(
    given,
    defaultValue,
    onValueChange,
    () => {
      setPicked(undefined)
      setPlus(undefined)
      setHome("")
    },
    true
  )
  const [left, setLeft] = React.useState(false)
  const parts = splitPhone(value, picked ?? country)
  const place = parts.country
  const wrong = plus
    ? "This country code doesn't exist"
    : parts.digits && parts.digits.length < place.least
      ? "A few numbers are missing"
      : undefined
  useUnread(inputId, wrong)
  const problem = error ?? (left ? wrong : undefined)
  const write = (code: string, digits: string) =>
    setValue(digits ? `+${code}${digits}` : "")

  // In the language of the reader. A server may write some names differently.
  const { locale } = useLocale()
  const inBrowser = useInBrowser()
  const names = React.useMemo(() => {
    if (!inBrowser) return
    const say = new Intl.DisplayNames([locale], { type: "region" })
    return countries
      .map((one) => ({ ...one, name: say.of(one.id) ?? one.name }))
      .toSorted((a, b) => a.name.localeCompare(b.name, locale))
  }, [locale, inBrowser])

  return (
    <FieldBox
      ref={root}
      label={label}
      inputId={inputId}
      error={problem}
      disabled={disabled}
      look={look}
      className={className}
    >
      <div dir="ltr" className="flex items-center gap-2.5">
        {/* The phone's own list opens, which is the quickest one to use. */}
        <span className="relative -ms-1.5 flex h-7 shrink-0 items-center gap-1 rounded-md px-1.5 text-base font-medium tracking-[-0.01em] tabular-nums hover:bg-foreground/6 has-focus-visible:ring-2 has-focus-visible:ring-ring">
          +{place.code}
          <ChevronDownIcon
            aria-hidden
            className="size-3.5 text-muted-foreground"
          />
          <select
            aria-label="Country"
            value={place.id}
            disabled={disabled}
            onChange={(event) => {
              const next = countries.find(
                (one) => one.id === event.target.value
              )!
              setPicked(next.id)
              setPlus(undefined)
              write(next.code, parts.digits)
              input.current?.focus()
            }}
            className="absolute inset-0 size-full cursor-(--cursor) text-base opacity-0"
          >
            {(names ?? [place]).map((one) => (
              <option key={one.id} value={one.id}>
                {one.name} (+{one.code})
              </option>
            ))}
          </select>
        </span>
        <input
          data-motion={motion}
          {...props}
          {...inputProps(inputId, problem, disabled)}
          ref={both}
          type="tel"
          autoComplete="tel"
          placeholder={placeholder ?? groupPhone(place.example, place.groups)}
          value={plus ?? home + groupPhone(parts.digits, place.groups)}
          onFocus={() => setLeft(false)}
          onBlur={() => {
            setLeft(true)
            setHome("")
          }}
          onChange={(event) => {
            const text = event.target.value
            if (/^[^\d+]*(\+|00)/.test(text)) {
              const digits = text.replace(/^\D*00/, "").replace(/\D/g, "")
              const found = countryOf(digits, place)
              setPlus(found ? undefined : text)
              setHome("")
              if (!found) return setValue("")
              setPicked(found.id)
              const rest = digits.slice(found.code.length)
              return write(found.code, dropHome(rest, found))
            }
            setPlus(undefined)
            const typed = text.replace(/\D/g, "").slice(0, 15)
            const digits = dropHome(typed, place)
            const front = typed.slice(0, typed.length - digits.length)
            setHome(front)
            const { selectionStart } = event.target
            const before = text.slice(0, selectionStart ?? 0).replace(/\D/g, "")
            // When React writes the spaces, the cursor jumps to the end. So in
            // the middle of a number they are written here, and it stays.
            if (before.length < typed.length) {
              const group = (some: string) =>
                some.slice(0, front.length) +
                groupPhone(some.slice(front.length), place.groups)
              const at = group(before).length
              event.target.value = group(typed)
              event.target.setSelectionRange(at, at)
            }
            write(place.code, digits)
          }}
          className={cn(inputStyle, "tabular-nums")}
        />
      </div>
      {name && (
        <input type="hidden" disabled={disabled} name={name} value={value} />
      )}
    </FieldBox>
  )
}

export { PhoneInput, type PhoneInputProps }
