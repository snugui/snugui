import { Label } from "@/components/snug/label"
import { Textarea } from "@/components/snug/textarea"

export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Label htmlFor="note">Note</Label>
      <Textarea id="note" placeholder="Anything we should know?" />
    </div>
  )
}
