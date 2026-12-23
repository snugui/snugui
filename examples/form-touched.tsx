"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/snug/button"
import { DatePicker } from "@/components/snug/date-picker"
import { Form, useFields } from "@/components/snug/form"
import { TextField } from "@/components/snug/text-field"

const schema = z.object({
  email: z.email("This doesn't look like an email yet"),
  day: z.string().min(1, "Pick a day"),
})

export default function Example() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: "", day: "" },
    // After you leave a field, and from then on while you write.
    mode: "onTouched",
  })
  const field = useFields(form)
  return (
    <Form
      form={form}
      onSubmit={() => new Promise((resolve) => setTimeout(resolve, 800))}
      className="grid w-full max-w-md gap-2"
    >
      <TextField label="Email" type="email" {...field("email")} />
      <DatePicker label="Start on" today="2026-06-16" {...field("day")} />
      <Button type="submit" size="lg" className="mt-2">
        Save
      </Button>
    </Form>
  )
}
