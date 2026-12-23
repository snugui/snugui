"use client"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/snug/combobox"

const frameworks = ["Astro", "Next.js", "Nuxt", "Remix", "SvelteKit"]

export default function Example() {
  return (
    <Combobox items={frameworks}>
      <ComboboxInput
        aria-label="Framework"
        placeholder="Pick a framework"
        className="w-56"
      />
      <ComboboxContent>
        <ComboboxEmpty>Nothing by that name</ComboboxEmpty>
        <ComboboxList>
          {(framework: string) => (
            <ComboboxItem key={framework} value={framework}>
              {framework}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
