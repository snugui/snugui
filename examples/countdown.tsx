import { Countdown } from "@/components/snug/countdown"

export default function Example() {
  return (
    <div className="grid gap-4">
      <p className="text-muted-foreground">2028 starts in</p>
      <Countdown to={new Date(Date.UTC(2028, 0, 1))} over="Happy new year" />
    </div>
  )
}
