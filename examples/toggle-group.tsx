import { ToggleGroup, ToggleGroupItem } from "@/components/snug/toggle-group"

export default function Example() {
  return (
    <ToggleGroup multiple defaultValue={["bold"]} aria-label="Text style">
      <ToggleGroupItem value="bold" className="font-bold">
        Bold
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" className="italic">
        Italic
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
