import { Skeleton } from "@/components/snug/skeleton"

export default function Example() {
  return (
    <div className="flex w-full max-w-xs items-center gap-3.5">
      <Skeleton className="size-10 rounded-full" />
      <div className="grid flex-1 gap-2">
        <Skeleton className="h-3 w-32" />
        <Skeleton className="h-3 w-48" />
      </div>
    </div>
  )
}
