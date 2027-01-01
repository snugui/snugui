"use client"

import * as React from "react"
import { Combobox } from "@base-ui/react/combobox"
import { ChevronDownIcon } from "lucide-react"

import { CountryFlag } from "@/components/snug/country-flag"
import {
  FieldBox,
  inputProps,
  inputStyle,
  useUnread,
} from "@/components/snug/field-box"
import {
  SelectList,
  type SelectFieldOption,
} from "@/components/snug/select-field"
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
  /** Shows flags, like `{ DE, FR, PT }` or all of them from `lib/flags`. */
  flags?: Record<string, string>
}

/** A phone number. Paste one with a plus, and it finds the country by itself. */
function PhoneInput({
  label,
  error,
  look,
  field,
  fieldSize,
  className,
  id,
  ref,
  disabled,
  name,
  value: given,
  defaultValue = "",
  onValueChange,
  country = "US",
  flags,
  placeholder,
  motion,
  ...props
}: PhoneInputProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const own = React.useId()
  const listId = React.useId()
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
  const options = React.useMemo(() => {
    if (!inBrowser) return []
    const say = new Intl.DisplayNames([locale], { type: "region" })
    return countries
      .map(({ id, name, code }): SelectFieldOption => ({
        value: id,
        label: say.of(id) ?? name,
        leading: flags && <CountryFlag code={id} flags={flags} />,
        trailing: (
          <span className="text-sm text-muted-foreground tabular-nums">
            +{code}
          </span>
        ),
      }))
      .toSorted((a, b) => a.label.localeCompare(b.label, locale))
  }, [locale, inBrowser, flags])
  const [search, setSearch] = React.useState("")
  const { contains, startsWith } = Combobox.useFilter({ sensitivity: "base" })
  const codeOf = (id: string) => countries.find((one) => one.id === id)!.code
  const words = search.trim()
  const early = (one: SelectFieldOption) => Number(startsWith(one.label, words))
  // By name or by code, with or without the plus. "In" is India first.
  const found = options
    .filter(
      ({ label, value }) =>
        contains(label, words) || `+${codeOf(value)}`.includes(words)
    )
    .toSorted((a, b) => early(b) - early(a))
  const here = options.find((one) => one.value === place.id) ?? {
    value: place.id,
    label: place.name,
  }
  // After a pick you go on with the number. After Escape you are back here.
  const done = React.useRef(false)
  const opener = React.useRef<HTMLButtonElement>(null)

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
    >
      <div dir="ltr" className="flex items-center gap-2.5">
        <Combobox.Root
          items={options}
          filteredItems={found}
          value={here}
          onValueChange={(option) => {
            if (!option) return
            done.current = true
            if (option.value === place.id) return
            setPicked(option.value)
            setPlus(undefined)
            write(codeOf(option.value), parts.digits)
          }}
          inputValue={search}
          onInputValueChange={setSearch}
          onOpenChange={(open) => {
            if (open) done.current = false
            else setSearch("")
          }}
          isItemEqualToValue={(
            one: SelectFieldOption,
            two: SelectFieldOption
          ) => one.value === two.value}
          itemToStringLabel={(option: SelectFieldOption) => option.label}
          itemToStringValue={(option: SelectFieldOption) => option.value}
          autoHighlight
          disabled={disabled}
        >
          <Combobox.Trigger
            ref={opener}
            aria-labelledby={`${listId} ${listId}-value`}
            className="-ms-1.5 flex h-7 shrink-0 cursor-(--cursor) items-center gap-1 rounded-md px-1.5 text-base font-medium tracking-[-0.01em] tabular-nums outline-none hover:bg-foreground/6 focus-visible:ring-2 focus-visible:ring-ring data-popup-open:bg-foreground/6"
          >
            {flags && (
              <CountryFlag code={place.id} flags={flags} className="me-1" />
            )}
            <span id={listId} hidden>
              Country
            </span>
            <span id={`${listId}-value`}>
              <span className="sr-only">{here.label} </span>+{place.code}
            </span>
            <ChevronDownIcon
              aria-hidden
              className="size-3.5 text-muted-foreground"
            />
          </Combobox.Trigger>
          <SelectList
            labelId={listId}
            label="Country"
            search
            empty="Nothing by that name. Try the code"
            source={{ text: search }}
            // As wide as the field, and not over its name.
            anchor={() =>
              opener.current?.closest("[data-snug=field-box]") ?? null
            }
            finalFocus={() => (done.current ? input.current : true)}
          />
        </Combobox.Root>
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
