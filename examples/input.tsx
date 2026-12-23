import { Input } from "@/components/snug/input"
import { Label } from "@/components/snug/label"

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="name">Name</Label>
      <Input id="name" placeholder="First and last" />
    </div>
  )
}
