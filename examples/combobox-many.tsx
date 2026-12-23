"use client"

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/snug/combobox"

const labels = ["Bug", "Design", "Docs", "Feature", "Urgent"]

export default function Example() {
  const anchor = useComboboxAnchor()
  return (
    <Combobox multiple items={labels} defaultValue={["Bug"]}>
      <ComboboxChips ref={anchor} className="w-72">
        <ComboboxValue>
          {(list: string[]) => (
            <>
              {list.map((label) => (
                <ComboboxChip key={label}>{label}</ComboboxChip>
              ))}
              <ComboboxChipsInput
                aria-label="Labels"
                placeholder={list.length ? "" : "Add a label"}
              />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>Nothing by that name</ComboboxEmpty>
        <ComboboxList>
          {(label: string) => (
            <ComboboxItem key={label} value={label}>
              {label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
