"use client"

import * as React from "react"
import {
  get,
  useFormState,
  useWatch,
  type FieldPath,
  type FieldPathValue,
  type FieldValues,
  type SubmitHandler,
  type UseFormReturn,
} from "react-hook-form"

import { focusIn } from "@/components/snug/hooks/use-focus"

type FormProps<Values extends FieldValues, Sent> = Omit<
  React.ComponentProps<"form">,
  "onSubmit"
> & {
  /** What `useForm` gave you. */
  form: UseFormReturn<Values, unknown, Sent>
  /** Runs when everything is right. While it is busy, the form knows. */
  onSubmit: SubmitHandler<Sent>
}

/** What needs another look, or the group it is in when only that says so. */
const mistake =
  "[aria-invalid=true], [data-invalid]:not(:has([aria-invalid=true]))"

/**
 * A form that goes to the first mistake by itself. Press a reset button in it,
 * and everything goes back to how it started.
 */
function Form<Values extends FieldValues, Sent = Values>({
  form,
  onSubmit,
  onReset,
  onBlur,
  ...props
}: FormProps<Values, Sent>) {
  return (
    <form
      data-snug="form"
      noValidate
      // Sent before the page is awake, a password would end up in the address.
      method="post"
      onBlur={(event) => {
        onBlur?.(event)
        // Leaving any kind of field counts for your rules, so the modes
        // "onBlur" and "onTouched" of your form work with all of them.
        const box = event.target.closest("[data-snug]")
        const next: Node | null = event.relatedTarget
        // Going into its own calendar or list isn't leaving.
        const own = [...(box?.querySelectorAll("[aria-controls]") ?? [])].some(
          (one) =>
            document
              .getElementById(one.getAttribute("aria-controls") ?? "")
              ?.contains(next)
        )
        if (!box || box.contains(next) || own) return
        const names = [...box.querySelectorAll<HTMLInputElement>("[name]")]
        for (const name of new Set(names.map((one) => one.name))) {
          const value: unknown = get(form.getValues(), name)
          if (value !== undefined)
            void form
              .register(name as FieldPath<Values>)
              .onBlur({ type: "blur", target: { name, value } })
        }
      }}
      onSubmit={(event) => {
        const box = event.currentTarget
        // What your server said last time shouldn't stop another try.
        form.clearErrors()
        return form.handleSubmit(onSubmit, () => {
          // Wait until the mistakes are on the page.
          setTimeout(() => {
            const first = box.querySelector<HTMLElement>(mistake)
            if (first) focusIn(first)
          })
        })(event)
      }}
      onReset={(event) => {
        form.reset()
        onReset?.(event)
      }}
      {...props}
    />
  )
}

/**
 * Connects any field with one line: `<TextField label="Name" {...field("name")} />`.
 * For a switch or a checkbox, use `field.check("name")`.
 */
function useFields<Values extends FieldValues, Sent = Values>(
  form: UseFormReturn<Values, unknown, Sent>
) {
  const { control } = form
  const values = useWatch({ control })
  const { errors } = useFormState({ control })

  const set = <Name extends FieldPath<Values>>(
    name: Name,
    value: FieldPathValue<Values, Name>
  ) => {
    const now = get(errors, name) as { type?: string } | undefined
    // From `form.setError`, not from your rules. It was about the old text.
    if (now && !now.type) form.clearErrors(name)
    // The way a plain input does it, so the `mode` of your form decides when
    // people hear about mistakes, and `isValid` is always right.
    void form
      .register(name)
      .onChange({ type: "change", target: { name, value } })
  }
  const error = (name: string) =>
    (get(errors, name) as { message?: string } | undefined)?.message

  const field = <Name extends FieldPath<Values>>(name: Name) => ({
    name,
    value: get(values, name) as FieldPathValue<Values, Name>,
    error: error(name),
    // Some fields say null when they are empty. Your rules decide about that.
    onValueChange: (value: FieldPathValue<Values, Name> | null) =>
      set(name, value as FieldPathValue<Values, Name>),
  })
  const check = <Name extends FieldPath<Values>>(name: Name) => ({
    name,
    checked: !!get(values, name),
    "aria-invalid": error(name) ? (true as const) : undefined,
    onCheckedChange: (checked: boolean) =>
      set(name, checked as FieldPathValue<Values, Name>),
  })
  return Object.assign(field, { check, error })
}

export { Form, useFields, type FormProps }
