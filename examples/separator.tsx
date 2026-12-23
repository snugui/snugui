import { Separator } from "@/components/snug/separator"

export default function Example() {
  return (
    <div className="flex h-5 items-center gap-4 text-sm">
      Docs <Separator orientation="vertical" /> API
      <Separator orientation="vertical" /> Status
    </div>
  )
}
