import type * as React from "react"

import { cn } from "cn"

type CountryFlagProps = Omit<
  React.ComponentProps<"svg">,
  "viewBox" | "children"
> & {
  /** Two letters, like "PT". Small letters are fine too. */
  code: string
  /**
   * The flags it can show, like `{ DE, FR, PT }` from `lib/flags`. Only those
   * end up in your app. A code that isn't in there shows its letters.
   */
  flags: Record<string, string>
  /**
   * What a screen reader says. Leave it out when the name of the country is
   * written next to it, or people hear it twice.
   */
  label?: string
}

/** What people write, and what the list of countries calls it. */
const otherCodes: Record<string, string> = { UK: "GB", EL: "GR" }

/** The flag of a country. It looks the same on every device, also on Windows. */
function CountryFlag({
  code,
  flags,
  label,
  className,
  ...props
}: CountryFlagProps) {
  const asked = code.trim().toUpperCase()
  const drawing = flags[otherCodes[asked] ?? asked]
  return (
    <svg
      data-snug="country-flag"
      viewBox="0 0 30 20"
      // A round or square one shows the middle.
      preserveAspectRatio="xMidYMid slice"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        // The fine line keeps the white of Japan apart from a white page.
        "inline-block h-4 w-6 shrink-0 rounded-[3px] bg-foreground/7 outline-1 -outline-offset-1 outline-foreground/12",
        className
      )}
      {...props}
    >
      {drawing ? (
        // A color, and what is painted with it. The first one is the ground.
        [...drawing.matchAll(/(#\w+) ?([^#]*)/g)].map(
          ([, color, path], index) => (
            <path key={index} fill={color} d={path || "M0 0h30v20H0z"} />
          )
        )
      ) : (
        <text
          x="15"
          y="14"
          textAnchor="middle"
          className="fill-muted-foreground text-[11px] font-semibold"
        >
          {asked.slice(0, 2) || "?"}
        </text>
      )}
    </svg>
  )
}

export { CountryFlag, type CountryFlagProps }
