"use client"

import * as React from "react"

import {
  FieldBox,
  inputProps,
  inputStyle,
  useEarlyWords,
  useUnread,
  type FieldBoxProps,
} from "@/components/snug/field-box"
import type { FieldOptions } from "@/components/snug/text-field"
import { useBothRefs } from "@/components/snug/hooks/use-focus"
import { useValue } from "@/components/snug/hooks/use-value"
import {
  checkMask,
  editMask,
  hintOf,
  readMask,
  showMask,
  type Masked,
} from "@/components/snug/lib/mask"
import { cn } from "cn"

type MaskedInputProps = FieldOptions &
  Pick<FieldBoxProps, "trailing" | "answer"> & {
    /**
     * Like "00/00/0000". 0 is a digit, A is a letter, * is one of both, and
     * everything else stands still. Or a function, when the pattern depends on
     * what was typed.
     */
    mask: string | ((plain: string) => string)
    /** What the empty places show, as long as the mask, like "DD/MM/YYYY". */
    hint?: string
    /** Only what people filled in, like "24122026". */
    value?: string
    defaultValue?: string
    onValueChange?: (
      value: string,
      more: {
        /** With the fixed characters, like "24/12/2026". */
        formatted: string
        /** Every place is filled in, with something that may be there. */
        complete: boolean
      }
    ) => void
    /** What a browser may fill in here, like "postal-code". */
    autoComplete?: string
  }

const empty: Masked = { text: "", plain: "", cursor: 0 }

/**
 * A browser forgets how to undo as soon as a page writes into its field, so the
 * steps are kept here. Letters in a row are one step.
 */
function useSteps() {
  const kept = React.useRef({ steps: [empty], at: 0, kind: "" })
  return {
    add: (now: Masked, next: Masked, kind: string, typedAt: number) => {
      let { steps, at } = kept.current
      const last = steps[at]!
      // Your code put something else in.
      if (last.text !== now.text) [steps, at] = [[now], 0]
      const goesOn =
        at > 0 &&
        kind === kept.current.kind &&
        kind === "insertText" &&
        typedAt === last.cursor
      steps = [...steps.slice(0, goesOn ? at : at + 1), next]
      kept.current = { steps, at: steps.length - 1, kind }
    },
    go: (by: 1 | -1) => {
      const { steps, at } = kept.current
      const step = steps[at + by]
      if (step) kept.current = { steps, at: at + by, kind: "" }
      return step
    },
  }
}

/** Puts in the dashes while people type, and shows what is still missing. */
function MaskedInput({
  mask,
  hint,
  label,
  error,
  trailing,
  answer,
  look,
  field,
  fieldSize,
  motion,
  className,
  id,
  ref,
  disabled,
  name,
  value: given,
  defaultValue = "",
  onValueChange,
  placeholder,
  autoComplete = "off",
  ...props
}: MaskedInputProps) {
  const own = React.useId()
  const inputId = id ?? own
  const input = React.useRef<HTMLInputElement>(null)
  const both = useBothRefs(input, ref)
  // What was typed last. The text can have a dash more than the value needs.
  const [typed, setTyped] = React.useState(empty)
  const [left, setLeft] = React.useState(false)
  const steps = useSteps()
  const [value, setValue, root] = useValue(
    given,
    defaultValue,
    (next: string) => {
      const { missing, fits } = checkMask(mask, next)
      const complete = missing === 0 && fits
      onValueChange?.(next, { formatted: showMask(mask, next), complete })
    },
    () => {
      setTyped(empty)
      setLeft(false)
    },
    true
  )

  // Yours can have the dashes in it, or come from an old list.
  const mine = typed.plain === value
  const plain = mine ? value : readMask(mask, value)
  const text = mine ? typed.text : showMask(mask, plain)
  const { missing, fits, onlyDigits } = checkMask(mask, plain)
  const unit = (count: number) =>
    `${onlyDigits ? "digit" : "character"}${count === 1 ? "" : "s"}`
  const wrong = !plain
    ? undefined
    : missing > 0
      ? `${label} needs ${missing} more ${unit(missing)}`
      : missing < 0
        ? `${label} has ${-missing} ${unit(-missing)} too many`
        : fits
          ? undefined
          : `Check ${label} for a typo`
  useUnread(inputId, wrong)
  const problem = error ?? (left ? wrong : undefined)
  const whole = hintOf(mask, plain, hint)

  const show = (next: Masked) => {
    const field = input.current
    // React would write it later, and the cursor would jump to the end.
    if (field && field.value !== next.text) field.value = next.text
    if (field && field === document.activeElement)
      field.setSelectionRange(next.cursor, next.cursor)
    setTyped(next)
    if (next.plain !== value) setValue(next.plain)
  }
  const step = (by: 1 | -1) => {
    const next = steps.go(by)
    // At the end of the steps, the field has to stay as it is.
    show(next ?? { text, plain, cursor: input.current?.selectionStart ?? 0 })
  }
  const change = (
    now: Masked,
    words: string,
    cursor: number,
    kind = "insertText"
  ) => {
    const forward = kind === "deleteContentForward"
    const next = editMask(mask, now, words, cursor, forward)
    if (next.text !== now.text)
      steps.add(now, next, kind, cursor - (words.length - now.text.length))
    show(next)
  }
  const now = { text, plain, cursor: text.length }
  // How it was before a phone, or a keyboard for Chinese, started a word. Such
  // a word may change until it is done, and writing into it would double it.
  const before = React.useRef<Masked>(undefined)
  useEarlyWords(inputId, (words) => change(now, words, words.length, ""))

  return (
    <FieldBox
      ref={root}
      label={label}
      inputId={inputId}
      required={props.required}
      error={problem}
      disabled={disabled}
      trailing={trailing}
      answer={answer}
      look={look}
      field={field}
      fieldSize={fieldSize}
      motion={motion}
      className={className}
    >
      {/* Codes and numbers are read from the left everywhere. */}
      <div dir="ltr" className="relative tabular-nums">
        <input
          {...props}
          {...inputProps(inputId, problem, disabled)}
          data-snug="masked-input"
          ref={both}
          type="text"
          inputMode={onlyDigits ? "numeric" : "text"}
          autoCapitalize={onlyDigits ? undefined : "characters"}
          autoCorrect="off"
          spellCheck={false}
          autoComplete={autoComplete}
          placeholder={placeholder ?? whole}
          value={text}
          onFocus={() => setLeft(false)}
          onBlur={() => {
            setLeft(true)
            // A dash at the end that waited for more.
            setTyped({ text: showMask(mask, plain), plain, cursor: 0 })
          }}
          onChange={(event) => {
            const { value: words, selectionStart } = event.target
            const { inputType = "" } = event.nativeEvent as InputEvent
            const cursor = selectionStart ?? words.length
            // From the menu of the browser, or a phone that is shaken.
            if (inputType === "historyUndo") return step(-1)
            if (inputType === "historyRedo") return step(1)
            if (!before.current) return change(now, words, cursor, inputType)
            const next = editMask(mask, before.current, words, cursor)
            setTyped({ ...next, text: words })
            if (next.plain !== value) setValue(next.plain)
          }}
          onCompositionStart={() => {
            before.current = now
          }}
          onCompositionEnd={({ currentTarget }) => {
            const { value: words, selectionStart } = currentTarget
            change(before.current ?? now, words, selectionStart ?? words.length)
            before.current = undefined
          }}
          onKeyDown={(event) => {
            if (!(event.metaKey || event.ctrlKey) || event.altKey) return
            const key = event.key.toLowerCase()
            if (key !== "z" && !(key === "y" && event.ctrlKey)) return
            event.preventDefault()
            step(key === "z" && !event.shiftKey ? -1 : 1)
          }}
          className={cn(inputStyle, "tabular-nums")}
        />
        {text && text.length < whole.length && (
          <span
            aria-hidden
            className={cn(
              inputStyle,
              "pointer-events-none absolute inset-0 overflow-hidden whitespace-pre"
            )}
          >
            <span className="invisible">{text}</span>
            <span className="font-normal text-muted-foreground">
              {whole.slice(text.length)}
            </span>
          </span>
        )}
      </div>
      {name && (
        <input type="hidden" disabled={disabled} name={name} value={plain} />
      )}
    </FieldBox>
  )
}

export { MaskedInput, type MaskedInputProps }
