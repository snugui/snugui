"use client"

import * as React from "react"
import { Dialog } from "@base-ui/react/dialog"
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react"

import { isRtl, readKey } from "@/components/snug/lib/direction"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type GalleryImage = {
  src: string
  /** What can be seen, for people who can't see it. */
  alt: string
  /** Shown under the large photo. */
  description?: string
}

type ImageGalleryProps = Omit<React.ComponentProps<"div">, "children"> & {
  photos: GalleryImage[]
}

const round =
  "grid size-10 place-items-center rounded-full bg-white/12 text-white transition-colors duration-150 outline-none hover:bg-white/22 focus-visible:ring-2 focus-visible:ring-white disabled:opacity-30"

/** One large photo and a few small ones. Press one to see it up close. */
function ImageGallery({
  photos,
  className,
  motion,
  ...props
}: ImageGalleryProps & {
  /** How lively it is. The nearest setting wins. */ motion?: Motion
}) {
  const [open, setOpen] = React.useState(false)
  const [place, setAt] = React.useState(0)
  // The next product can have fewer photos.
  const at = Math.min(place, photos.length - 1)
  const [close, setClose] = React.useState<[x: number, y: number]>()
  const swipe = React.useRef<number>(undefined)
  const small = photos.slice(1, 5)
  const more = photos.length - 1 - small.length
  const go = (next: number) => {
    if (next < 0 || next >= photos.length) return
    setAt(next)
    setClose(undefined)
  }
  const photo = photos[at]
  if (!photos.length) return null

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        setClose(undefined)
      }}
    >
      <div
        data-snug="image-gallery"
        className={cn("grid content-start gap-2", className)}
        data-motion={motion}
        {...props}
      >
        {[photos[0], ...small].map((one, index) => (
          <Dialog.Trigger
            key={one!.src}
            onClick={() => go(index)}
            className={cn(
              "group relative overflow-hidden rounded-xl bg-foreground/5 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              index === 0
                ? "col-span-4 aspect-4/3 rounded-2xl"
                : "aspect-square"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={one!.src}
              alt={one!.alt}
              className="size-full object-cover transition-transform duration-500 ease-snug group-hover:scale-[1.03] motion-reduce:transition-none"
            />
            {index === 4 && more > 0 && (
              <span className="absolute inset-0 grid place-items-center bg-black/45 font-medium text-white">
                {more} more
              </span>
            )}
          </Dialog.Trigger>
        ))}
      </div>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/92 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup
          aria-label={photo!.alt}
          onKeyDown={(event) => {
            if (readKey(event) === "ArrowRight") go(at + 1)
            if (readKey(event) === "ArrowLeft") go(at - 1)
          }}
          className="fixed inset-0 z-50 flex flex-col text-white transition-[opacity,scale] duration-300 ease-snug outline-none data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0 motion-reduce:transition-none"
        >
          <div className="flex h-16 shrink-0 items-center justify-between ps-6 pe-3 text-sm">
            <span aria-live="polite" className="tabular-nums">
              {at + 1} of {photos.length}
            </span>
            <Dialog.Close aria-label="Close" className={round}>
              <XIcon className="size-5" />
            </Dialog.Close>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-3 sm:px-20">
            <button
              type="button"
              aria-label={close ? "Back to normal size" : "Look closer"}
              onPointerDown={(event) => {
                swipe.current = event.clientX
              }}
              onPointerUp={(event) => {
                const by = event.clientX - (swipe.current ?? event.clientX)
                const on = isRtl(event.currentTarget) ? by > 0 : by < 0
                if (Math.abs(by) > 50 && !close) go(at + (on ? 1 : -1))
              }}
              onPointerMove={(event) => {
                if (!close) return
                const box = event.currentTarget.getBoundingClientRect()
                setClose([
                  ((event.clientX - box.left) / box.width) * 100,
                  ((event.clientY - box.top) / box.height) * 100,
                ])
              }}
              onClick={(event) => {
                if (
                  // The keyboard has no place, so it can't have swiped.
                  event.detail > 0 &&
                  Math.abs(event.clientX - (swipe.current ?? event.clientX)) >
                    10
                )
                  return
                const box = event.currentTarget.getBoundingClientRect()
                // Pressed with the keyboard, there is no place, so use the middle.
                setClose(
                  close
                    ? undefined
                    : event.detail === 0
                      ? [50, 50]
                      : [
                          ((event.clientX - box.left) / box.width) * 100,
                          ((event.clientY - box.top) / box.height) * 100,
                        ]
                )
              }}
              className={cn(
                "max-h-full max-w-full overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-white",
                close
                  ? "cursor-zoom-out touch-none"
                  : "cursor-zoom-in touch-pan-y"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={photo!.src}
                src={photo!.src}
                alt={photo!.alt}
                draggable={false}
                style={{
                  transformOrigin: close
                    ? `${close[0]}% ${close[1]}%`
                    : undefined,
                }}
                className={cn(
                  "max-h-[calc(100svh-9.5rem)] w-auto max-w-full animate-in transition-transform duration-300 ease-snug fade-in-0 motion-reduce:animate-none motion-reduce:transition-none",
                  close && "scale-250"
                )}
              />
            </button>
            <button
              type="button"
              aria-label="Photo before"
              disabled={at === 0}
              onClick={() => go(at - 1)}
              className={cn(round, "absolute start-5 max-sm:hidden")}
            >
              <ChevronLeftIcon className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              disabled={at === photos.length - 1}
              onClick={() => go(at + 1)}
              className={cn(round, "absolute end-5 max-sm:hidden")}
            >
              <ChevronRightIcon className="size-5" />
            </button>
          </div>
          <p className="flex min-h-18 shrink-0 items-center justify-center px-6 text-center text-sm text-balance text-white/75">
            {photo!.description}
          </p>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export { ImageGallery, type GalleryImage, type ImageGalleryProps }
