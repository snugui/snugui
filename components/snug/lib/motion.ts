/**
 * How lively things are. Put data-motion on the page or any part of it, or use
 * the motion setting of a single component. The nearest one wins.
 *
 * "lively" answers every press, "calm" only fades and slides, and "off" stands
 * still. People who asked their device for less motion never get "lively".
 */
export type Motion = "lively" | "calm" | "off"

export const motions: Motion[] = ["lively", "calm", "off"]

/** What counts at this spot, for the few moves that need JavaScript. */
export const isLively = (part: Element) =>
  getComputedStyle(part).getPropertyValue("--lively").trim() === "1"

/** How menus and popovers open. Closed halfway, they turn around right there. */
export const opens =
  "origin-(--transform-origin) transition-[opacity,scale,translate] duration-[calc(150ms+90ms*var(--lively))] ease-(--ease-answer) data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:scale-97 data-starting-style:opacity-0 data-[side=bottom]:data-starting-style:-translate-y-2 data-[side=inline-end]:data-starting-style:-translate-x-2 rtl:data-[side=inline-end]:data-starting-style:translate-x-2 data-[side=inline-start]:data-starting-style:translate-x-2 rtl:data-[side=inline-start]:data-starting-style:-translate-x-2 data-[side=left]:data-starting-style:translate-x-2 data-[side=right]:data-starting-style:-translate-x-2 data-[side=top]:data-starting-style:translate-y-2 motion-reduce:scale-100! motion-reduce:transition-opacity"
