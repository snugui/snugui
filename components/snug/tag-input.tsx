"use client"

import * as React from "react"
import { XIcon } from "lucide-react"

import {
  FieldBox,
  FieldChoice,
  inputProps,
  inputStyle,
} from "@/components/snug/field-box"
import type { FieldOptions } from "@/components/snug/text-field"
import { useValue } from "@/components/snug/hooks/use-value"
import { cn } from "cn"

type TagInputProps = FieldOptions & {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** Offered while people are in the field, so tags stay the same. */
  ideas?: string[]
  max?: number
}

/** Free words. Enter or a comma adds one, and pasting a list adds them all. */
function TagInput({
  label,
  value: given,
  defaultValue = [],
  onValueChange,
  ideas = [],
  max = Infinity,
  name,
  placeholder,
  error,
  disabled,
  required,
  id,
  ref,
  autoFocus,
  look,
  motion,
  className,
}: TagInputProps) {
  const own = React.useId()
  const inputId = id ?? own
  const [text, setText] = React.useState("")
  const [tags, setTags, root] = useValue(
    given,
    defaultValue,
    onValueChange,
    () => setText("")
  )
  const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase()
  const add = (words: string) => {
    const next = [...tags]
    for (const word of words.split(/[,\n\t]/).map((one) => one.trim()))
      if (word && next.length < max && !next.some((tag) => same(tag, word)))
        next.push(word)
    if (next.length !== tags.length) setTags(next)
    setText("")
  }
  const full = tags.length >= max
  const offered = ideas
    .filter(
      (idea) =>
        !tags.some((tag) => same(tag, idea)) &&
        idea.toLowerCase().includes(text.trim().toLowerCase())
    )
    .slice(0, 6)
  return (
    <FieldBox
      ref={root}
      data-snug="tag-input"
      label={label}
      inputId={inputId}
      error={error}
      disabled={disabled}
      look={look}
      motion={motion}
      className={className}
      onBlur={(event) => {
        // Going on to an idea isn't leaving. The half word isn't a tag then.
        if (text.trim() && !event.currentTarget.contains(event.relatedTarget))
          add(text)
      }}
      answer={
        full ? (
          <span className="text-muted-foreground">
            That&apos;s all {max}. Take one out to add another
          </span>
        ) : offered.length ? (
          <div className="flex flex-wrap gap-1.5">
            {offered.map((idea) => (
              <FieldChoice key={idea} onClick={() => add(idea)}>
                {idea}
              </FieldChoice>
            ))}
          </div>
        ) : undefined
      }
    >
      <div className="flex flex-wrap items-center gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="flex h-7 max-w-full items-center gap-1 rounded-lg bg-foreground/7 ps-2.5 pe-0.5 text-sm font-medium"
          >
            <span className="truncate">{tag}</span>
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              disabled={disabled}
              onClick={() => setTags(tags.filter((one) => one !== tag))}
              className="relative grid size-6 place-items-center rounded-md text-muted-foreground outline-none after:absolute after:-inset-1 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              <XIcon className="size-3" />
            </button>
          </span>
        ))}
        <input
          {...inputProps(inputId, error, disabled)}
          ref={ref}
          autoFocus={autoFocus}
          autoComplete="off"
          aria-required={required}
          readOnly={full}
          placeholder={tags.length ? undefined : placeholder}
          value={text}
          onChange={(event) => {
            const next = event.target.value
            if (next.includes(",")) add(next)
            else setText(next)
          }}
          onPaste={(event) => {
            const pasted = event.clipboardData.getData("text")
            if (!/[,\n\t]/.test(pasted)) return
            event.preventDefault()
            add(text + pasted)
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return
            if (event.key === "Enter" && text.trim()) {
              event.preventDefault()
              add(text)
            }
            if (event.key === "Backspace" && !text && tags.length)
              setTags(tags.slice(0, -1))
          }}
          className={cn(inputStyle, "w-24 flex-1")}
        />
      </div>
      {name &&
        tags.map((tag) => (
          <input
            key={tag}
            type="hidden"
            disabled={disabled}
            name={name}
            value={tag}
          />
        ))}
    </FieldBox>
  )
}

export { TagInput, type TagInputProps }
