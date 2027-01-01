"use client"

import * as React from "react"
import { Combobox } from "@base-ui/react/combobox"
import { CheckIcon, ChevronDownIcon, SearchIcon } from "lucide-react"

import { FieldFrame, RequiredMark } from "@/components/snug/field-box"
import { useLocale } from "@/components/snug/locale-provider"
import { Spinner } from "@/components/snug/spinner"
import type { FieldOptions } from "@/components/snug/text-field"
import { useBothRefs } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import { cn } from "cn"

type SelectFieldOption = {
  value: string
  label: string
  description?: string
  /** In front of the name, e.g. a flag, a face or an icon. */
  leading?: React.ReactNode
  /** On the right, e.g. a price or a time. */
  trailing?: React.ReactNode
  disabled?: boolean
}

type SharedProps = Omit<FieldOptions, "placeholder" | "ref"> & {
  /** What takes the focus. `ref.current.focus()` puts the cursor there. */
  ref?: React.Ref<HTMLButtonElement>
  /** All of them. With `loadOptions`, only the ones that are picked already. */
  options?: SelectFieldOption[]
  /**
   * For long lists on a server. Runs when the list opens and while people type.
   * The signal tells you when nobody waits for the answer anymore.
   */
  loadOptions?: (
    text: string,
    signal: AbortSignal
  ) => Promise<SelectFieldOption[]>
  placeholder?: string
  /**
   * Shows a search box right away. On its own from eight options up. A shorter
   * list shows it once people type.
   */
  search?: boolean
  /** Said when nothing matches. */
  empty?: string
}

type SelectFieldProps = SharedProps & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

type MultiSelectProps = SharedProps & {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** How many can be picked. */
  max?: number
}

/** The options you gave, or the ones your server sends. */
function useOptions<Option extends SelectFieldOption>(
  options: Option[],
  load?: (text: string, signal: AbortSignal) => Promise<Option[]>
) {
  const [text, setText] = React.useState("")
  const [state, setState] = React.useState<"ready" | "busy" | "failed">("ready")
  const [list, setList] = React.useState<Option[]>([])
  // Every option that was ever here, so what you picked keeps its name.
  const [known, setKnown] = React.useState<Option[]>([])
  const { contains, startsWith } = Combobox.useFilter({ sensitivity: "base" })
  const wait = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const stop = React.useRef<AbortController>(undefined)
  React.useEffect(
    () => () => {
      clearTimeout(wait.current)
      stop.current?.abort()
    },
    []
  )
  const ask = (words: string, later = 0) => {
    if (!load) return
    clearTimeout(wait.current)
    stop.current?.abort()
    const { signal } = (stop.current = new AbortController())
    setState("busy")
    wait.current = setTimeout(async () => {
      try {
        const found = await load(words.trim(), signal)
        if (signal.aborted) return
        setList(found)
        setKnown((now) => [
          ...now.filter((one) => !found.some((two) => two.value === one.value)),
          ...found,
        ])
        setState("ready")
      } catch {
        if (signal.aborted) return
        setList([])
        setState("failed")
      }
    }, later)
  }
  /**
   * Names that start with it are first, then the ones that only have it, and
   * then the ones with every word somewhere, in any order.
   */
  const find = (words: string) =>
    options
      .map((option) => {
        const { label, description = "" } = option
        const score = startsWith(label, words)
          ? 3
          : contains(label, words)
            ? 2
            : Number(
                words
                  .split(/\s+/)
                  .every((word) => contains(`${label} ${description}`, word))
              )
        return { option, score }
      })
      .filter(({ score }) => score > 0)
      .toSorted((one, two) => two.score - one.score)
      .map(({ option }) => option)
  const words = text.trim()
  return {
    text,
    state,
    all: load ? [...options, ...known] : options,
    // Your server has done this part already.
    found: load ? list : words ? find(words) : options,
    again: () => ask(text),
    onText: (next: string) => {
      setText(next)
      ask(next, 250)
    },
    onOpen: (open: boolean) => {
      if (open) ask("")
      else setText("")
    },
  }
}

/** How options are compared, named and sent. */
const reading = {
  itemToStringLabel: (option: SelectFieldOption) => option.label,
  itemToStringValue: (option: SelectFieldOption) => option.value,
  isItemEqualToValue: (one: SelectFieldOption, two: SelectFieldOption) =>
    one.value === two.value,
}

/** The closed field: its name, and what is picked. */
function Box({
  as: Trigger = Combobox.Trigger,
  labelId,
  label,
  required,
  error,
  look,
  field,
  fieldSize,
  motion,
  count,
  className,
  children,
  ...props
}: Pick<
  FieldOptions,
  "label" | "required" | "error" | "look" | "field" | "fieldSize" | "motion"
> & {
  /** What opens it, when that isn't a combobox. */
  as?: React.ComponentType<React.ComponentProps<"button">>
  labelId: string
  count?: number
} & React.ComponentProps<"button">) {
  return (
    <Trigger
      data-box="box"
      data-look={look}
      data-field={field}
      data-field-size={fieldSize}
      data-motion={motion}
      data-invalid={error ? "" : undefined}
      aria-labelledby={`${labelId} ${labelId}-value`}
      aria-invalid={error ? true : undefined}
      className={cn(
        "group/pick relative isolate flex w-full min-w-0 cursor-(--cursor) items-end gap-3 rounded-[18px] well px-5 pt-3 pb-3.5 text-start transition-[background-color,box-shadow] duration-200 ease-out outline-none not-data-popup-open:not-focus-visible:hover:bg-[color-mix(in_oklab,var(--look-well,transparent),var(--foreground)_6%)] focus-visible:lifted data-popup-open:lifted motion-reduce:transition-none",
        "data-disabled:pointer-events-none data-disabled:opacity-50",
        error &&
          "animate-[no_calc(360ms*var(--lively))_ease-in-out] bg-[oklch(0.65_0.17_30/0.08)] dark:bg-[oklch(0.65_0.17_30/0.16)]",
        className
      )}
      {...props}
    >
      <FieldFrame />
      <span data-box="words" className="min-w-0 flex-1">
        <span data-box="name" className="mb-0.5 block text-xs leading-4">
          <span
            id={labelId}
            className={error ? "text-negative" : "text-muted-foreground"}
          >
            {error && <span className="sr-only">{label}: </span>}
            {error ?? label}
          </span>
          {required && <RequiredMark />}
        </span>
        <span
          id={`${labelId}-value`}
          className="flex h-7 items-center gap-2.5 text-base font-medium tracking-[-0.01em]"
        >
          {children}
        </span>
      </span>
      <span className="flex h-7 items-center gap-2">
        {!!count && (
          <span
            aria-hidden
            className="rounded-full bg-foreground/7 px-2 text-xs leading-5 font-medium tabular-nums"
          >
            {count}
          </span>
        )}
        <ChevronDownIcon className="size-4.5 text-muted-foreground transition-transform duration-200 group-data-popup-open/pick:rotate-180 motion-reduce:transition-none" />
      </span>
    </Trigger>
  )
}

const Placeholder = ({ children }: { children: React.ReactNode }) => (
  <span
    data-box="hint"
    className="truncate font-normal tracking-normal text-muted-foreground"
  >
    {children}
  </span>
)

/** The line around a field, for its list. In a row it starts after the label. */
const frameOf = (id: string) =>
  document
    .getElementById(id)
    ?.closest("[data-box=box]")
    ?.querySelector("[data-box=frame]") ?? null

/** The open list. With `tick`, each option shows a box to tick. */
function List({
  labelId,
  label,
  search,
  empty,
  source,
  tick = false,
  isOff = (option) => !!option.disabled,
  footer,
  anchor,
  finalFocus,
}: Pick<SharedProps, "label" | "search" | "empty"> &
  Pick<Combobox.Popup.Props, "finalFocus"> & {
    /** What it lines up with, when that isn't what opens it. */
    anchor?: Combobox.Positioner.Props["anchor"]
    labelId: string
    source: Pick<ReturnType<typeof useOptions>, "text"> &
      Partial<ReturnType<typeof useOptions>>
    tick?: boolean
    isOff?: (option: SelectFieldOption) => boolean
    footer?: React.ReactNode
  }) {
  return (
    <Combobox.Portal>
      <Combobox.Positioner
        anchor={anchor ?? (() => frameOf(labelId))}
        sideOffset={8}
        className="z-50 outline-none"
      >
        <Combobox.Popup
          aria-labelledby={labelId}
          finalFocus={finalFocus}
          className="flex max-h-[min(24rem,var(--available-height))] w-(--anchor-width) max-w-(--available-width) min-w-56 origin-(--transform-origin) flex-col overflow-hidden rounded-[18px] floating transition-[opacity,scale] duration-150 ease-out outline-none data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97 data-starting-style:opacity-0 motion-reduce:transition-none"
        >
          {/* A short list hides it until you type. The keys live in here. */}
          <div
            className={cn(
              "flex h-12 shrink-0 items-center gap-2.5 border-b border-foreground/7 px-4",
              !search && !source.text && "sr-only"
            )}
          >
            <SearchIcon aria-hidden className="size-4 text-muted-foreground" />
            <Combobox.Input
              aria-label={`Search ${label}`}
              placeholder="Search"
              // A phone brings its keyboard only when there is a lot to search.
              inputMode={search ? undefined : "none"}
              onKeyDown={(event) => {
                // Without a search box, the space bar picks, like in any select.
                if (event.key !== " " || search || source.text) return
                event.preventDefault()
                event.currentTarget
                  .closest("[role=dialog]")
                  ?.querySelector<HTMLElement>("[data-highlighted]")
                  ?.click()
              }}
              className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground md:text-[15px]"
            />
            {source.state === "busy" && (
              <Spinner className="text-muted-foreground" />
            )}
          </div>
          <Combobox.Empty className="px-4 text-sm text-muted-foreground not-empty:py-6 not-empty:text-center">
            {source.state === "failed" ? (
              <>
                <span className="block pb-1">It didn&apos;t load</span>
                <button
                  type="button"
                  onClick={source.again}
                  className="rounded-md font-medium text-foreground underline decoration-foreground/25 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Try again
                </button>
              </>
            ) : source.state === "busy" ? (
              "One moment"
            ) : source.text ? (
              empty
            ) : (
              "Nothing here yet"
            )}
          </Combobox.Empty>
          <Combobox.List className="min-h-0 overflow-y-auto overscroll-contain p-1.5 empty:p-0">
            {(option: SelectFieldOption) => (
              <Combobox.Item
                key={option.value}
                value={option}
                disabled={isOff(option)}
                className="group/option flex min-h-11 cursor-(--cursor) items-center gap-3 rounded-xl px-3 py-2 text-[15px] outline-none select-none data-highlighted:bg-foreground/6 data-disabled:cursor-default data-disabled:opacity-40"
              >
                {tick && (
                  <span className="grid size-5 shrink-0 place-items-center rounded-[7px] text-primary-foreground shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_24%,transparent)] transition-colors duration-150 group-aria-selected/option:bg-primary group-aria-selected/option:shadow-none">
                    <Combobox.ItemIndicator>
                      <CheckIcon className="size-3.5" strokeWidth={2.75} />
                    </Combobox.ItemIndicator>
                  </span>
                )}
                {option.leading}
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">
                    {option.label}
                  </span>
                  {option.description && (
                    <span className="block text-sm leading-5 text-muted-foreground">
                      {option.description}
                    </span>
                  )}
                </span>
                {!tick && (
                  <Combobox.ItemIndicator>
                    <CheckIcon className="size-4" />
                  </Combobox.ItemIndicator>
                )}
                {option.trailing}
              </Combobox.Item>
            )}
          </Combobox.List>
          {footer}
        </Combobox.Popup>
      </Combobox.Positioner>
    </Combobox.Portal>
  )
}

/** Pick one from a list, long or short. Each option can explain itself. */
function SelectField({
  options = [],
  loadOptions,
  value: given,
  defaultValue = "",
  onValueChange,
  placeholder = "Pick one",
  search = !!loadOptions || options.length >= 8,
  empty = "Nothing by that name",
  name,
  disabled,
  required,
  label,
  ref,
  ...box
}: SelectFieldProps) {
  const labelId = React.useId()
  const [value, setValue, root] = useValue(given, defaultValue, onValueChange)
  const both = useBothRefs(root, ref)
  const source = useOptions(options, loadOptions)
  const picked =
    source.all.find((option) => option.value === value) ??
    // Your server hasn't sent it yet. It stays picked, or a save would lose it.
    (loadOptions && value ? { value, label: value } : null)
  return (
    <Combobox.Root
      items={loadOptions ? source.found : options}
      filteredItems={source.found}
      value={picked}
      onValueChange={(option) =>
        option && option.value !== value && setValue(option.value)
      }
      inputValue={source.text}
      onInputValueChange={source.onText}
      onOpenChange={source.onOpen}
      {...reading}
      autoHighlight
      name={name}
      disabled={disabled}
      required={required}
    >
      <Box
        ref={both}
        labelId={labelId}
        label={label}
        required={required}
        data-snug="select-field"
        {...box}
      >
        {picked ? (
          <>
            {picked.leading}
            <span className="truncate">{picked.label}</span>
          </>
        ) : (
          <Placeholder>{placeholder}</Placeholder>
        )}
      </Box>
      <List
        labelId={labelId}
        label={label}
        search={search}
        empty={empty}
        source={source}
      />
    </Combobox.Root>
  )
}

/** Pick several from a list. Search it, or take all of it at once. */
function MultiSelect({
  options = [],
  loadOptions,
  value: given,
  defaultValue = [],
  onValueChange,
  placeholder = "Pick a few",
  max = Infinity,
  search = !!loadOptions || options.length >= 8,
  empty = "Nothing by that name",
  name,
  disabled,
  required,
  label,
  ref,
  ...box
}: MultiSelectProps) {
  const labelId = React.useId()
  const { locale } = useLocale()
  const [value, setValue, root] = useValue(given, defaultValue, onValueChange)
  const both = useBothRefs(root, ref)
  const source = useOptions(options, loadOptions)
  // In a long list, what you picked before is on top when you come back.
  const [first, setFirst] = React.useState(value)

  const picked = value.flatMap((one) => {
    const option = source.all.find((option) => option.value === one)
    if (option) return [option]
    // Your server hasn't sent it yet. It stays picked, or a save would lose it.
    return loadOptions ? [{ value: one, label: one }] : []
  })
  const isFirst = (option: SelectFieldOption) =>
    Number(search && first.includes(option.value))
  const found = source.found.toSorted((one, two) => isFirst(two) - isFirst(one))
  const free = found
    .filter((option) => !option.disabled)
    .map((option) => option.value)
  const withAll = [...new Set([...value, ...free])]
  const canTakeAll =
    // "All" would only be the ones that are here now.
    !loadOptions &&
    free.length > 1 &&
    withAll.length > value.length &&
    withAll.length <= max

  return (
    <Combobox.Root
      multiple
      items={loadOptions ? source.found : options}
      filteredItems={found}
      value={picked}
      onValueChange={(list) => setValue(list.map((option) => option.value))}
      inputValue={source.text}
      onInputValueChange={source.onText}
      onOpenChange={(open) => {
        source.onOpen(open)
        if (open) setFirst(value)
      }}
      {...reading}
      autoHighlight
      name={name}
      disabled={disabled}
      required={required}
    >
      <Box
        ref={both}
        labelId={labelId}
        label={label}
        required={required}
        count={picked.length > 2 ? picked.length : undefined}
        data-snug="multi-select"
        {...box}
      >
        {picked.length ? (
          <span className="truncate">
            {new Intl.ListFormat(locale).format(
              picked.map((option) => option.label)
            )}
          </span>
        ) : (
          <Placeholder>{placeholder}</Placeholder>
        )}
      </Box>
      <List
        labelId={labelId}
        label={label}
        search={search}
        empty={empty}
        source={source}
        tick
        isOff={(option) =>
          !!option.disabled ||
          (picked.length >= max && !value.includes(option.value))
        }
        footer={
          <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-t border-foreground/7 ps-4 pe-2 text-sm">
            <span aria-live="polite" className="text-muted-foreground">
              {max < Infinity
                ? `${picked.length} of ${max}`
                : picked.length
                  ? `${picked.length} picked`
                  : "None yet"}
            </span>
            {(canTakeAll || picked.length > 0) && (
              <button
                type="button"
                onClick={() => setValue(canTakeAll ? withAll : [])}
                className="h-8 rounded-[10px] px-3 font-medium transition-colors duration-150 outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:h-10"
              >
                {!canTakeAll
                  ? "Clear"
                  : source.text.trim()
                    ? `Take these ${free.length}`
                    : "Select all"}
              </button>
            )}
          </div>
        }
      />
    </Combobox.Root>
  )
}

export {
  frameOf,
  MultiSelect,
  // For fields of your own that look the same, like the time zones.
  Box as SelectBox,
  List as SelectList,
  Placeholder as SelectPlaceholder,
  SelectField,
  // For a search of your own, on the spot or on a server.
  useOptions,
  type MultiSelectProps,
  type SelectFieldOption,
  type SelectFieldProps,
}
