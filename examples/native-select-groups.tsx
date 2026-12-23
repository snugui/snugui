"use client"

import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/snug/native-select"

export default function Example() {
  return (
    <NativeSelect aria-label="Send to" className="w-56">
      <NativeSelectOptGroup label="Close">
        <NativeSelectOption value="home">Home</NativeSelectOption>
        <NativeSelectOption value="work">Work</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Others">
        <NativeSelectOption value="emma">Emma</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  )
}
