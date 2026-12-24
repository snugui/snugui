"use client"

import * as React from "react"

import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"
import { useLocale } from "@/components/snug/locale-provider"

type AnimatedNumberProps = Omit<AnimatedTextProps, "text"> & {
  value: number
  /** How it is written. The same settings as Intl.NumberFormat. */
  format?: Intl.NumberFormatOptions
}

type AnimatedTextProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  /** Any number as text, like "$1,284" or "11.4%". Only the digits roll. */
  text: string
}

/** Every digit rolls to its new place, so a change is felt and not missed. */
function AnimatedNumber({ value, format, ...props }: AnimatedNumberProps) {
  const { locale } = useLocale()
  return (
    <AnimatedText
      text={new Intl.NumberFormat(locale, format).format(value)}
      {...props}
    />
  )
}

/** The same for text that is written already. */
function AnimatedText({
  text,
  motion,
  className,
  ...props
}: AnimatedTextProps) {
  // Letters that join up, like in Arabic, can't be shown one by one.
  if (/[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(text))
    return (
      <span
        data-snug="animated-number"
        className={cn("tabular-nums", className)}
        data-motion={motion}
        {...props}
      >
        {text}
      </span>
    )
  const letters = [...text]
  return (
    <span
      data-snug="animated-number"
      // Numbers read from left to right everywhere.
      dir="ltr"
      className={cn("inline-flex whitespace-pre tabular-nums", className)}
      data-motion={motion}
      {...props}
    >
      <span className="sr-only">{text}</span>
      {letters.map((letter, index) => {
        // Counted from the right, so the ones stay the ones.
        const key = letters.length - index
        return /\d/.test(letter) ? (
          <span
            key={key}
            aria-hidden
            // Tight digits reach past their own box, so it is a bit wider than
            // the place it takes.
            className="relative -mx-[0.12em] inline-block h-[1lh] overflow-hidden px-[0.12em]"
          >
            <span className="invisible">0</span>
            <span
              style={{ translate: `0 -${Number(letter)}lh` }}
              className="absolute inset-x-0 top-0 flex flex-col text-center transition-[translate] duration-500 ease-snug motion-reduce:transition-none"
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
                <span key={digit} className="h-[1lh]">
                  {digit}
                </span>
              ))}
            </span>
          </span>
        ) : (
          <span key={`${key}-${letter}`} aria-hidden>
            {letter}
          </span>
        )
      })}
    </span>
  )
}

export { AnimatedNumber, AnimatedText, type AnimatedNumberProps }
