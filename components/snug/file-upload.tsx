"use client"

import * as React from "react"
import { CheckIcon, RotateCwIcon, UploadIcon, XIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import { useBothRefs } from "@/components/snug/hooks/use-focus"
import { useGlide } from "@/components/snug/hooks/use-glide"
import { useFormReset } from "@/components/snug/hooks/use-value"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"

type UploadedFile = {
  id: string
  file: File
  state: "sending" | "done" | "failed"
  /** From 0 to 1. */
  progress: number
  problem?: string
  /** Trying again can't help, e.g. because the file is too big. */
  final?: boolean
}

type FileUploadProps = {
  label: string
  /** What fits, e.g. "PNG or JPG, up to 10 MB". */
  description?: string
  /**
   * Send the file to your own server. Call `onProgress` with 0 to 1 on the way,
   * and throw an Error with a readable message when it goes wrong.
   */
  upload: (
    file: File,
    onProgress: (part: number) => void,
    signal: AbortSignal
  ) => Promise<void>
  onFilesChange?: (files: UploadedFile[]) => void
  /** Like the accept of a file input, e.g. "image/*". */
  accept?: string
  /** In bytes. */
  maxSize?: number
  /** With 1, a new file takes the place of the one before. */
  maxFiles?: number
  disabled?: boolean
  /** Goes on what takes the focus, for a label of your own. */
  id?: string
  /** What takes the focus. `ref.current.click()` opens the files too. */
  ref?: React.Ref<HTMLInputElement>
  /** Takes the focus as soon as it shows up, also in a dialog. */
  autoFocus?: boolean
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  className?: string
}

function fileSize(bytes: number) {
  if (bytes < 1000) return `${bytes} bytes`
  if (bytes < 1_000_000) return `${Math.round(bytes / 1000)} KB`
  return `${(bytes / 1_000_000).toFixed(1).replace(/\.0$/, "")} MB`
}

/** The accept of an input is ignored when files are dropped, so check it too. */
function fits(file: File, accept?: string) {
  if (!accept) return true
  return accept.split(",").some((rule) => {
    const wanted = rule.trim().toLowerCase()
    if (wanted.startsWith(".")) return file.name.toLowerCase().endsWith(wanted)
    if (wanted.endsWith("/*")) return file.type.startsWith(wanted.slice(0, -1))
    return file.type === wanted
  })
}

const plural = (count: number) => (count === 1 ? "1 file" : `${count} files`)

/** The photo itself, or the kind of file when there is nothing to see. */
function Thumb({ file }: { file: File }) {
  const [plain, setPlain] = React.useState(!file.type.startsWith("image/"))
  // The address only lives as long as the picture is on the page.
  const show = React.useCallback(
    (image: HTMLImageElement | null) => {
      if (!image) return
      const address = URL.createObjectURL(file)
      image.src = address
      return () => URL.revokeObjectURL(address)
    },
    [file]
  )
  const kind = file.name.split(".").pop()?.slice(0, 4).toUpperCase()
  return (
    <span
      aria-hidden
      className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-[10px] bg-foreground/6 text-[10px] font-medium text-muted-foreground"
    >
      {plain ? (
        file.name.includes(".") && kind
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={show}
          alt=""
          onError={() => setPlain(true)}
          className="size-full animate-in object-cover duration-200 fade-in-0 motion-reduce:animate-none"
        />
      )}
    </span>
  )
}

/** Drop files in. Each one fills its own row as it goes up. */
function FileUpload({
  label,
  description,
  upload,
  onFilesChange,
  accept,
  maxSize,
  maxFiles = 10,
  disabled,
  id,
  ref,
  autoFocus,
  look,
  motion,
  className,
}: FileUploadProps) {
  const own = React.useId()
  const inputId = id ?? own
  const input = React.useRef<HTMLInputElement>(null)
  const both = useBothRefs(input, ref)
  const [files, setFiles] = React.useState<UploadedFile[]>([])
  const [over, setOver] = React.useState(0)
  const [tooMany, setTooMany] = React.useState(false)
  const rows = useGlide<HTMLUListElement>()
  const stops = React.useRef(new Map<string, AbortController>())
  const count = React.useRef(0)
  const latest = React.useRef<UploadedFile[]>([])
  // The newest one, as a file is on its way longer than one draw.
  const tell = React.useRef(onFilesChange)
  React.useEffect(() => {
    tell.current = onFilesChange
  })

  const change = (next: UploadedFile[]) => {
    latest.current = next
    setFiles(next)
    tell.current?.(next)
  }
  const patch = (fileId: string, part: Partial<UploadedFile>) =>
    change(
      latest.current.map((one) =>
        one.id === fileId ? { ...one, ...part } : one
      )
    )

  /** Stops what is still on its way. */
  const stopAll = React.useCallback(() => {
    stops.current.forEach((stop) => stop.abort())
    stops.current.clear()
  }, [])
  React.useEffect(() => stopAll, [stopAll])
  const clear = () => {
    stopAll()
    setTooMany(false)
    change([])
  }
  const root = useFormReset(clear)

  const send = async (item: UploadedFile) => {
    const stop = new AbortController()
    stops.current.set(item.id, stop)
    patch(item.id, { state: "sending", progress: 0, problem: undefined })
    try {
      await upload(
        item.file,
        (part) => {
          if (!stop.signal.aborted) patch(item.id, { progress: part })
        },
        stop.signal
      )
      if (!stop.signal.aborted) patch(item.id, { state: "done", progress: 1 })
    } catch (error) {
      if (stop.signal.aborted) return
      patch(item.id, {
        state: "failed",
        problem:
          error instanceof Error && error.message
            ? error.message
            : "Didn't go through",
      })
    }
  }

  const add = (list: FileList | null) => {
    if (!list?.length || disabled) return
    if (maxFiles === 1) clear()
    const room = maxFiles - latest.current.length
    setTooMany(list.length > room)
    const added = Array.from(list)
      .slice(0, Math.max(0, room))
      .map((file): UploadedFile => {
        const problem = !fits(file, accept)
          ? "This kind of file doesn't fit here"
          : maxSize && file.size > maxSize
            ? `Too big. ${fileSize(maxSize)} at most`
            : undefined
        count.current += 1
        return {
          id: `${own}-${count.current}`,
          file,
          state: problem ? "failed" : "sending",
          progress: 0,
          problem,
          final: !!problem,
        }
      })
    change([...latest.current, ...added])
    added.filter((one) => !one.final).forEach((one) => void send(one))
  }

  const remove = (item: UploadedFile) => {
    stops.current.get(item.id)?.abort()
    stops.current.delete(item.id)
    setTooMany(false)
    change(latest.current.filter((one) => one.id !== item.id))
    input.current?.focus()
  }

  return (
    <div
      ref={root}
      data-snug="file-upload"
      data-look={look}
      data-motion={motion}
      className={className}
    >
      <div
        onDragEnter={(event) => {
          event.preventDefault()
          setOver(Math.max(1, event.dataTransfer.items.length))
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            setOver(0)
          }
        }}
        onDrop={(event) => {
          event.preventDefault()
          setOver(0)
          add(event.dataTransfer.files)
        }}
        // A screenshot is often only copied, and never saved.
        onPaste={(event) => add(event.clipboardData.files)}
        className={cn(
          "relative flex items-center gap-4 rounded-[18px] px-5 py-5 transition-[background-color,box-shadow] duration-200 ease-out has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-ring motion-reduce:transition-none",
          over
            ? "lifted"
            : "well hover:bg-[color-mix(in_oklab,var(--look-well,transparent),var(--foreground)_6%)]",
          disabled && "pointer-events-none"
        )}
      >
        <input
          ref={both}
          id={inputId}
          type="file"
          multiple={maxFiles > 1}
          accept={accept}
          disabled={disabled}
          autoFocus={autoFocus}
          aria-describedby={`${inputId}-note`}
          onChange={(event) => {
            add(event.target.files)
            // So the same file can be picked again after it was removed.
            event.target.value = ""
          }}
          className="absolute inset-0 z-10 size-full cursor-(--cursor) text-[0px] opacity-0"
        />
        <span
          className={cn(
            "grid size-11 shrink-0 place-items-center rounded-xl control",
            // The words stay clear, as they say why it is off.
            disabled && "opacity-50"
          )}
        >
          <UploadIcon
            aria-hidden
            className={cn(
              "size-4.5 transition-transform duration-300 ease-snug motion-reduce:transition-none",
              over > 0 && "-translate-y-0.5"
            )}
          />
        </span>
        <span className="min-w-0">
          <label
            htmlFor={inputId}
            className={cn(
              "block text-[15px] leading-5 font-medium tracking-[-0.01em]",
              disabled && "text-muted-foreground"
            )}
          >
            {over ? `Let go to add ${plural(over)}` : label}
          </label>
          <span
            id={`${inputId}-note`}
            aria-live="polite"
            className="mt-0.5 block text-sm leading-5 text-muted-foreground"
          >
            {tooMany ? `No more than ${plural(maxFiles)}` : description}
          </span>
        </span>
      </div>
      <span role="status" className="sr-only">
        {files.length > 0 &&
          `${files.filter((one) => one.state === "done").length} of ${plural(files.length)} added`}
      </span>
      {files.length > 0 && (
        <ul ref={rows} className="mt-2 grid gap-1.5" aria-label="Files">
          {files.map((item) => (
            <li
              key={item.id}
              data-glide={item.id}
              className={cn(
                "relative flex min-h-14 items-center gap-3 overflow-hidden rounded-2xl p-2 pe-2.5",
                item.state === "failed"
                  ? "bg-[oklch(0.65_0.17_30/0.08)] dark:bg-[oklch(0.65_0.17_30/0.16)]"
                  : "bg-foreground/3"
              )}
            >
              {item.state === "sending" && (
                <span
                  role="progressbar"
                  aria-label={item.file.name}
                  aria-valuenow={Math.round(item.progress * 100)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="absolute inset-0 origin-left bg-foreground/6 transition-transform duration-300 ease-out motion-reduce:transition-none rtl:origin-right"
                  style={{ transform: `scaleX(${item.progress})` }}
                />
              )}
              <Thumb file={item.file} />
              <span className="relative min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">
                  {item.file.name}
                </span>
                <span
                  className={cn(
                    "block text-[13px] text-muted-foreground tabular-nums",
                    item.state === "failed" && "text-negative"
                  )}
                  role={item.state === "failed" ? "alert" : undefined}
                >
                  {item.state === "failed"
                    ? item.problem
                    : item.state === "done"
                      ? fileSize(item.file.size)
                      : `${Math.round(item.progress * 100)}% of ${fileSize(item.file.size)}`}
                </span>
              </span>
              {item.state === "done" && (
                <CheckIcon
                  aria-label="Added"
                  className="relative size-4 shrink-0 text-(--positive-fill)"
                />
              )}
              {item.state === "failed" && !item.final && (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Try ${item.file.name} again`}
                  onClick={() => void send(item)}
                  className="relative"
                >
                  <RotateCwIcon />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={
                  item.state === "sending"
                    ? `Stop ${item.file.name}`
                    : `Remove ${item.file.name}`
                }
                onClick={() => remove(item)}
                className="relative"
              >
                <XIcon />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { FileUpload, type FileUploadProps, type UploadedFile }
