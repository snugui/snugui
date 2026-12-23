"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/snug/button"
import { Form, useFields } from "@/components/snug/form"
import { TextField } from "@/components/snug/text-field"

const schema = z.object({
  name: z.string().min(2, "At least two letters"),
  email: z.email("This doesn't look like an email yet"),
})

export default function Example() {
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "" },
    mode: "onChange",
  })
  const field = useFields(form)
  return (
    <Form
      form={form}
      onSubmit={() => new Promise((resolve) => setTimeout(resolve, 800))}
      className="grid w-full max-w-md gap-2"
    >
      <TextField label="Name" {...field("name")} />
      <TextField label="Email" type="email" {...field("email")} />
      <Button
        type="submit"
        size="lg"
        className="mt-2"
        disabled={!form.formState.isValid}
        loading={form.formState.isSubmitting}
        done={form.formState.isSubmitSuccessful}
      >
        Save
      </Button>
    </Form>
  )
}
