import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/snug/native-select"

export default function Example() {
  return (
    <NativeSelect aria-label="Country">
      <NativeSelectOption value="pt">Portugal</NativeSelectOption>
      <NativeSelectOption value="in">India</NativeSelectOption>
      <NativeSelectOption value="jp">Japan</NativeSelectOption>
    </NativeSelect>
  )
}
