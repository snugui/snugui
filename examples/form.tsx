"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { Button } from "@/components/snug/button"
import { ChipGroup } from "@/components/snug/chip-group"
import { CurrencyInput } from "@/components/snug/currency-input"
import { DatePicker } from "@/components/snug/date-picker"
import { Form, useFields } from "@/components/snug/form"
import { SelectField } from "@/components/snug/select-field"
import { SwitchField } from "@/components/snug/switch-field"
import { TextField } from "@/components/snug/text-field"

const options = (labels: string[]) =>
  labels.map((label) => ({ value: label, label }))

const schema = z.object({
  name: z.string().min(1, "Give it a name"),
  owner: z.string().min(1, "Pick someone"),
  tags: z.array(z.string()).min(1, "Pick at least one"),
  budget: z.number("Fill in an amount").min(100, "At least $100"),
  start: z.string().min(1, "Fill in a day"),
  updates: z.boolean(),
})

export default function Example() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      owner: "",
      tags: [] as string[],
      budget: 500,
      start: "",
      updates: true,
    },
  })
  const field = useFields(form)

  return (
    <Form
      form={form}
      onSubmit={async (values) => {
        await new Promise((resolve) => setTimeout(resolve, 800))
        // Your server can say no too.
        if (values.name === "Orbit")
          return form.setError("name", { message: "That name is taken" })
        toast(`${values.name} is ready`)
      }}
      className="grid w-full max-w-md gap-2"
    >
      <TextField label="Project name" {...field("name")} />
      <SelectField
        label="Who runs it?"
        options={options(["Nina Patel", "Emma Davis", "Finn Dietrich"])}
        {...field("owner")}
      />
      <CurrencyInput label="Budget" step={100} {...field("budget")} />
      <DatePicker label="Starts on" {...field("start")} />
      <ChipGroup
        className="px-1 pt-4"
        label="What is it about?"
        options={options(["Design", "Growth", "Research", "Mobile"])}
        {...field("tags")}
      />
      <SwitchField
        className="px-1"
        label="Weekly update"
        checkedDescription="Every Monday, by email"
        uncheckedDescription="You get none"
        {...field.check("updates")}
      />
      <div className="flex gap-2 pt-2">
        <Button type="submit" loading={form.formState.isSubmitting}>
          Start project
        </Button>
        <Button type="reset" variant="ghost">
          Start over
        </Button>
      </div>
    </Form>
  )
}
