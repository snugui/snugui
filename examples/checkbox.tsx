import { Checkbox } from "@/components/snug/checkbox"
import { Label } from "@/components/snug/label"

export default function Example() {
  return (
    <div className="grid gap-4">
      <Label>
        <Checkbox defaultChecked /> Remember me
      </Label>
      <Label>
        <Checkbox /> Add a card
      </Label>
      <Label>
        <Checkbox indeterminate /> All of them
      </Label>
    </div>
  )
}
