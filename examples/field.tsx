"use client"

import { Checkbox } from "@/components/snug/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/components/snug/field"
import { Input } from "@/components/snug/input"

export default function Example() {
  return (
    <FieldGroup className="max-w-sm">
      <FieldLabel htmlFor="wrap">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Weekly report</FieldTitle>
            <FieldDescription>Sent every Monday morning</FieldDescription>
          </FieldContent>
          <Checkbox id="wrap" defaultChecked />
        </Field>
      </FieldLabel>
      <Field data-invalid>
        <FieldLabel htmlFor="tag">Webhook URL</FieldLabel>
        <Input id="tag" aria-invalid aria-describedby="tag-error" />
        <FieldError id="tag-error">Add a full address, with https</FieldError>
      </Field>
    </FieldGroup>
  )
}
