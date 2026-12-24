"use client"

import * as React from "react"
import { ArrowRightIcon, CheckIcon } from "lucide-react"

import { Spinner } from "@/components/snug/spinner"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { isRtl, readKey } from "@/components/snug/lib/direction"
import { explain } from "@/components/snug/lib/explain"
import { cn } from "cn"

type SlideToConfirmProps = {
  /** What it does, e.g. "Slide to pay $86". */
  children: string
  doneText: string
  onDone: () => Promise<void> | void
  disabled?: boolean
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  className?: string
}

const KNOB = 48

/** For phones, where a press happens by accident and a slide doesn't. */
function SlideToConfirm({
  children,
  doneText,
  onDone,
  disabled,
  look,
  motion,
  className,
}: SlideToConfirmProps) {
  const [part, setPart] = React.useState(0)
  const [moving, setMoving] = React.useState(false)
  const [state, setState] = React.useState<"busy" | "done">()
  const [problem, setProblem] = React.useState<string>()
  const box = React.useRef<HTMLDivElement>(null)
  const start = React.useRef(0)
  const way = React.useRef(1)
  const room = () => (box.current?.clientWidth ?? 0) - KNOB - 8
  const slid = (event: React.PointerEvent) =>
    Math.min(
      1,
      Math.max(0, (way.current * (event.clientX - start.current)) / room())
    )

  const finish = async () => {
    setMoving(false)
    setPart(1)
    setState("busy")
    setProblem(undefined)
    try {
      await onDone()
      setState("done")
    } catch (error) {
      setProblem(explain(error))
      setState(undefined)
      setPart(0)
    }
  }
  const busy = disabled || state !== undefined

  return (
    <div
      ref={box}
      data-snug="slide-to-confirm"
      data-look={look}
      data-motion={motion}
      className={cn(
        "@container relative h-14 w-full max-w-sm rounded-full bg-foreground/6 p-1 select-none",
        disabled && "opacity-50",
        className
      )}
    >
      <span
        aria-hidden
        style={{ opacity: state ? 1 : 1 - part * 1.6 }}
        className="absolute inset-0 grid place-items-center text-[15px] font-medium"
      >
        {state === "done" ? doneText : state === "busy" ? "" : children}
      </span>
      <button
        type="button"
        role="slider"
        aria-label={children}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(part * 100)}
        aria-valuetext={state === "done" ? doneText : undefined}
        aria-disabled={busy || undefined}
        style={{
          translate: `calc(${part} * var(--dir, 1) * (100cqw - ${KNOB + 8}px)) 0`,
          insetInlineStart: 4,
        }}
        onPointerDown={(event) => {
          if (busy) return
          event.currentTarget.setPointerCapture(event.pointerId)
          way.current = isRtl(event.currentTarget) ? -1 : 1
          start.current = event.clientX - way.current * part * room()
          setMoving(true)
        }}
        onPointerMove={(event) => {
          if (moving) setPart(slid(event))
        }}
        onPointerUp={(event) => {
          if (!moving) return
          // From the pointer. After a quick slide, `part` is one move behind.
          if (slid(event) > 0.92) finish()
          else {
            setMoving(false)
            setPart(0)
          }
        }}
        onPointerCancel={() => {
          setMoving(false)
          setPart(0)
        }}
        onKeyDown={(event) => {
          if (busy) return
          if (readKey(event) === "ArrowRight") {
            event.preventDefault()
            if (part > 0.7) finish()
            else setPart(part + 0.25)
          }
          if (readKey(event) === "ArrowLeft" || event.key === "Escape")
            setPart(event.key === "Escape" ? 0 : Math.max(0, part - 0.25))
        }}
        onBlur={() => !state && setPart(0)}
        className={cn(
          "absolute top-1 grid size-12 cursor-grab touch-none place-items-center rounded-full bg-primary text-primary-foreground outline-offset-2 outline-ring focus-visible:outline-2 active:cursor-grabbing [&_svg]:size-5",
          !moving &&
            "transition-[translate] duration-300 ease-snug motion-reduce:transition-none"
        )}
      >
        {state === "busy" ? (
          <Spinner />
        ) : state === "done" ? (
          <CheckIcon />
        ) : (
          <ArrowRightIcon />
        )}
      </button>
      <span role="status" className="sr-only">
        {state === "done" && doneText}
      </span>
      {problem && (
        <p
          role="alert"
          className="absolute inset-x-5 top-full mt-2 text-center text-sm text-negative"
        >
          {problem}
        </p>
      )}
    </div>
  )
}

export { SlideToConfirm, type SlideToConfirmProps }
