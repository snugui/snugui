import { Label } from "@/components/snug/label"
import { RadioGroup, RadioGroupItem } from "@/components/snug/radio-group"

export default function Example() {
  return (
    <RadioGroup defaultValue="card" aria-label="Pay with" className="w-auto">
      <Label>
        <RadioGroupItem value="card" /> Card
      </Label>
      <Label>
        <RadioGroupItem value="bank" /> Bank
      </Label>
    </RadioGroup>
  )
}
