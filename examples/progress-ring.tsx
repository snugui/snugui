import { ProgressRing } from "@/components/snug/progress-ring"

export default function Example() {
  return (
    <div className="flex items-center gap-5">
      <ProgressRing label="Storage" value={68} className="size-14 text-sm">
        68
      </ProgressRing>
      <ProgressRing label="Setup" value={2} max={5} />
      <ProgressRing label="Done" value={5} max={5} />
    </div>
  )
}
