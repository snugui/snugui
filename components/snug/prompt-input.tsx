"use client"

import * as React from "react"
import { ArrowUpIcon, SquareIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { useBothRefs } from "@/components/snug/hooks/use-focus"
import { useMention } from "@/components/snug/hooks/use-mention"
import { useValue } from "@/components/snug/hooks/use-value"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"

type PromptOption = {
  /** Written after the @ or the /, like "june-report.pdf" or "summarize". */
  name: string
  description?: string
  icon?: React.ReactNode
}

type PromptInputProps = {
  /** Read out by screen readers. */
  label?: string
  placeholder?: string
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Also gets the names after an @. */
  onSend: (text: string, mentions: string[]) => void
  /** People, files or anything else to point at with an @. */
  mentions?: PromptOption[]
  /** Things to do, with a / as the first letter. */
  commands?: PromptOption[]
  /** An answer is being written. The button then stops it. */
  busy?: boolean
  onStop?: () => void
  /** Goes on the left under the words, e.g. a button to add files. */
  tools?: React.ReactNode
  /** Files that go along, above the words. They can also go without words. */
  attachments?: React.ReactNode
  /** Files that were pasted or dropped on it. Show them in `attachments`. */
  onFiles?: (files: File[]) => void
  /** Ways to begin. They go away once someone starts writing. */
  ideas?: string[]
  disabled?: boolean
  /** Goes on what takes the focus, for a label of your own. */
  id?: string
  /** What takes the focus. `ref.current.focus()` puts the cursor there. */
  ref?: React.Ref<HTMLTextAreaElement>
  /** Takes the focus as soon as it shows up, also in a dialog. */
  autoFocus?: boolean
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  className?: string
}

/** The words, and the colors under them, have to lie exactly on each other. */
const writing =
  "min-h-13 w-full px-5 pt-4 pb-1 text-base leading-6 break-words whitespace-pre-wrap"

/** Where people talk to your AI. Enter sends, Shift and Enter starts a line. */
function PromptInput({
  label = "Message",
  placeholder = "Ask anything",
  value: given,
  defaultValue = "",
  onValueChange,
  onSend,
  mentions = [],
  commands = [],
  busy = false,
  onStop,
  tools,
  attachments,
  onFiles,
  ideas = [],
  disabled,
  id,
  ref,
  autoFocus,
  look,
  motion,
  className,
}: PromptInputProps) {
  const [value, setValue] = useValue(given, defaultValue, onValueChange)
  const { listId, found, current, isCommand, parts, pick, point, ...mention } =
    useMention({ value, onChange: setValue, mentions, commands })
  const input = mention.field.ref
  const both = useBothRefs(input, ref)
  const box = React.useRef<HTMLFormElement>(null)
  const helps = mentions.length + commands.length > 0
  // The list opens where there is room for it.
  const [below, setBelow] = React.useState(false)
  // An empty list of files is nothing to show, and nothing to send.
  const hasFiles = React.Children.toArray(attachments).length > 0
  const ready = (value.trim() !== "" || hasFiles) && !busy && !disabled
  // Files are held over it.
  const [over, setOver] = React.useState(false)
  const takeFiles = (event: React.SyntheticEvent, data: DataTransfer) => {
    if (!onFiles || disabled || !data.files.length) return
    event.preventDefault()
    onFiles([...data.files])
  }
  const send = () => {
    if (!ready) return
    onSend(
      value.trim(),
      mention.mentioned.map((one) => one.name)
    )
    setValue("")
  }
  // A press on Send or Stop never takes the cursor out of the words. From the
  // keyboard the cursor goes back there, as the button is about to change.
  const stay = {
    onMouseDown: (event: React.MouseEvent) => event.preventDefault(),
    onClick: (event: React.MouseEvent) => {
      if (event.currentTarget === document.activeElement) input.current?.focus()
    },
  }

  return (
    <div
      data-snug="prompt-input"
      data-look={look}
      data-motion={motion}
      className={className}
    >
      <form
        ref={box}
        onSubmit={(event) => {
          event.preventDefault()
          send()
        }}
        {...(onFiles && {
          onDragOver: (event: React.DragEvent) => {
            if (disabled || !event.dataTransfer.types.includes("Files")) return
            event.preventDefault()
            setOver(true)
          },
          onDragLeave: (event: React.DragEvent) => {
            const to = event.relatedTarget
            if (to instanceof Node && event.currentTarget.contains(to)) return
            setOver(false)
          },
          onDrop: (event: React.DragEvent) => {
            setOver(false)
            takeFiles(event, event.dataTransfer)
          },
        })}
        className={cn(
          "relative surface rounded-3xl transition-shadow duration-200 focus-within:lifted motion-reduce:transition-none",
          over && "outline-2 outline-ring",
          disabled && "opacity-50"
        )}
      >
        {hasFiles && (
          <div className="flex flex-wrap gap-2 px-4 pt-4">{attachments}</div>
        )}
        {found.length > 0 && (
          <ul
            id={listId}
            role="listbox"
            aria-label={isCommand ? "Commands" : "Mentions"}
            className={cn(
              "absolute start-3 z-10 grid w-80 max-w-[calc(100%-1.5rem)] animate-in gap-0.5 rounded-2xl floating p-1.5 text-sm duration-150 fade-in-0 motion-reduce:animate-none",
              below
                ? "top-13 slide-in-from-top-1"
                : "bottom-full mb-2 slide-in-from-bottom-1"
            )}
          >
            {found.map((one, index) => (
              <li
                key={one.name}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={index === current}
                onPointerMove={() => point(index)}
                // Keeps the cursor in the text.
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => pick(one)}
                className={cn(
                  "flex min-h-10 cursor-(--cursor) items-center gap-3 rounded-xl px-2.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground",
                  index === current && "bg-foreground/6"
                )}
              >
                {one.icon}
                <span className="shrink-0 font-medium">
                  {isCommand && "/"}
                  {one.name}
                </span>
                <span className="ms-auto truncate text-muted-foreground">
                  {one.description}
                </span>
              </li>
            ))}
          </ul>
        )}
        <div className="grid max-h-60 overflow-y-auto">
          {/* Lies under the words, and gives the names a color. */}
          <div
            aria-hidden
            className={cn(writing, "col-start-1 row-start-1 text-transparent")}
          >
            {parts.map((part, index) =>
              index % 2 ? (
                <mark
                  key={index}
                  className="rounded-[4px] bg-chart-2/25 text-transparent"
                >
                  {part}
                </mark>
              ) : (
                part
              )
            )}{" "}
          </div>
          <textarea
            {...(helps ? mention.field : { onChange: mention.field.onChange })}
            ref={both}
            id={id}
            autoFocus={autoFocus}
            aria-label={label}
            placeholder={placeholder}
            value={value}
            rows={1}
            disabled={disabled}
            enterKeyHint="send"
            onPaste={(event) => {
              // A table from Excel comes with a picture of it. Take the words.
              if (event.clipboardData.getData("text/plain")) return
              takeFiles(event, event.clipboardData)
            }}
            onFocus={() =>
              setBelow((box.current?.getBoundingClientRect().top ?? 999) < 280)
            }
            onKeyDown={(event) => {
              if (helps) mention.field.onKeyDown(event)
              // Enter also picks a word in some languages. Don't send then.
              // Safari says so only with the number 229.
              const { isComposing, keyCode } = event.nativeEvent
              if (
                event.key === "Enter" &&
                !event.shiftKey &&
                !event.defaultPrevented &&
                !isComposing &&
                keyCode !== 229
              ) {
                event.preventDefault()
                send()
              }
            }}
            className={cn(
              writing,
              "col-start-1 row-start-1 resize-none overflow-hidden bg-transparent outline-none placeholder:text-muted-foreground"
            )}
          />
        </div>
        <div
          className="flex cursor-text items-center gap-1 p-2.5"
          onMouseDown={(event) => {
            if (event.target !== event.currentTarget) return
            event.preventDefault()
            input.current?.focus()
          }}
        >
          {tools}
          {/* Two buttons, not one that changes: a press on Stop would end as a
              press on Send, and send what is still being written. */}
          {busy && onStop ? (
            <Button
              key="stop"
              type="button"
              size="icon"
              aria-label="Stop"
              onMouseDown={stay.onMouseDown}
              onClick={(event) => {
                stay.onClick(event)
                onStop()
              }}
              className="ms-auto rounded-full"
            >
              <SquareIcon className="size-3 fill-current" />
            </Button>
          ) : (
            <Button
              key="send"
              type="submit"
              size="icon"
              aria-label="Send"
              disabled={!ready}
              {...stay}
              className="ms-auto rounded-full"
            >
              <ArrowUpIcon />
            </Button>
          )}
        </div>
      </form>
      {ideas.length > 0 && (
        <div
          inert={!!value}
          className={cn(
            "mt-3 flex flex-wrap gap-2 transition-opacity duration-200 motion-reduce:transition-none",
            value && "opacity-0"
          )}
        >
          {ideas.map((idea) => (
            <button
              key={idea}
              type="button"
              disabled={disabled}
              onClick={() => {
                setValue(idea)
                input.current?.focus()
              }}
              className="min-h-9 rounded-2xl bg-foreground/4 px-3.5 py-1.5 text-start text-sm text-muted-foreground transition-colors duration-150 outline-none hover:bg-foreground/7 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              {idea}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export { PromptInput, type PromptInputProps, type PromptOption }
