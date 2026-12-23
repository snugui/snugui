"use client"

import { ChevronDownIcon } from "lucide-react"

import { Button } from "@/components/snug/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/snug/dropdown-menu"
import { useValue } from "@/components/snug/hooks/use-value"

type ModelOption = {
  value: string
  name: string
  /** When to use it, in a few words. */
  description: string
  disabled?: boolean
}

type ModelSelectorProps = {
  models: ModelOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

/** Pick by what you need, not by a name. Fits in the tools of a PromptBox. */
function ModelSelector({
  models,
  value: given,
  defaultValue = models[0]?.value ?? "",
  onValueChange,
}: ModelSelectorProps) {
  const [value, setValue] = useValue(given, defaultValue, onValueChange)
  const picked = models.find((model) => model.value === value)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            data-snug="model-selector"
            aria-label={`Model: ${picked?.name ?? "none"}`}
            className="rounded-full font-normal"
          />
        }
      >
        {picked?.name ?? "Pick a model"}
        <ChevronDownIcon className="size-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(next) => setValue(next as string)}
        >
          {models.map((model) => (
            <DropdownMenuRadioItem
              key={model.value}
              value={model.value}
              disabled={model.disabled}
              closeOnClick
              className="py-2"
            >
              <span>
                <span className="block font-medium">{model.name}</span>
                <span className="block text-muted-foreground">
                  {model.description}
                </span>
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { ModelSelector, type ModelOption, type ModelSelectorProps }
