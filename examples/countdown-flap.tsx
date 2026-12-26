import { Countdown } from "@/components/snug/countdown"

export default function Example() {
  return (
    <div className="grid justify-items-center gap-6">
      <p className="text-lg text-muted-foreground">
        The doors in Berlin open in
      </p>
      <Countdown
        variant="flap"
        to={new Date("2027-03-12T18:00:00+01:00")}
        over="The doors are open"
      />
    </div>
  )
}
