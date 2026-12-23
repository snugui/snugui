"use client"

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/snug/field"
import { Input } from "@/components/snug/input"

export default function Example() {
  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend>Billing address</FieldLegend>
      <FieldDescription>We only use this for your invoices.</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="street">Street</FieldLabel>
          <Input id="street" autoComplete="street-address" />
        </Field>
        <Field>
          <FieldLabel htmlFor="city">City</FieldLabel>
          <Input id="city" autoComplete="address-level2" />
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}
