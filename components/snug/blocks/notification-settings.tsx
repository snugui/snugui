"use client"

import { Card } from "@/components/snug/card"
import { Checkbox } from "@/components/snug/checkbox"
import { useLocale } from "@/components/snug/locale-provider"
import { cn } from "cn"

type NotificationSettingsProps = {
  options: { id: string; name: string }[]
  topics: { id: string; name: string; description?: string; fixed?: boolean }[]
  /** The ways that are on for each topic. */
  value: Record<string, string[]>
  onValueChange: (value: Record<string, string[]>) => void
  className?: string
}

/** What should reach you, and how. The sentence on top sums it up. */
export function NotificationSettings({
  options,
  topics,
  value,
  onValueChange,
  className,
}: NotificationSettingsProps) {
  const { locale } = useLocale()
  const list = new Intl.ListFormat(locale, { type: "conjunction" })
  const quiet = topics.filter((topic) => !value[topic.id]?.length)
  return (
    <Card className={cn("w-full max-w-lg gap-0 px-5 pt-5 pb-3", className)}>
      <h2 className="text-lg font-medium tracking-[-0.02em]">
        What should reach you?
      </h2>
      <p
        aria-live="polite"
        className="min-h-10 leading-5 text-pretty text-muted-foreground"
      >
        {quiet.length === 0
          ? "You hear about everything"
          : quiet.length === topics.length
            ? "You hear about nothing"
            : `You won't hear about ${list.format(quiet.map((topic) => topic.name.toLowerCase()))}`}
      </p>
      <table className="mt-3 w-full">
        <thead>
          <tr className="text-[13px] text-muted-foreground">
            <th scope="col">
              <span className="sr-only">About</span>
            </th>
            {options.map((way) => (
              <th key={way.id} scope="col" className="w-16 pb-1 font-normal">
                {way.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-foreground/7">
          {topics.map((topic) => (
            <tr key={topic.id}>
              <th scope="row" className="py-3.5 pe-4 text-start font-normal">
                <span className="block font-medium">{topic.name}</span>
                {topic.description && (
                  <span className="block text-muted-foreground">
                    {topic.description}
                  </span>
                )}
              </th>
              {options.map((way) => {
                const on = value[topic.id]?.includes(way.id)
                return (
                  <td key={way.id}>
                    <span className="grid place-items-center">
                      <Checkbox
                        aria-label={`${topic.name} by ${way.name.toLowerCase()}`}
                        checked={!!on}
                        disabled={topic.fixed}
                        onCheckedChange={(next) =>
                          onValueChange({
                            ...value,
                            [topic.id]: next
                              ? [...(value[topic.id] ?? []), way.id]
                              : value[topic.id]!.filter(
                                  (one) => one !== way.id
                                ),
                          })
                        }
                      />
                    </span>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}
