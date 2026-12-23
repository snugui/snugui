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
