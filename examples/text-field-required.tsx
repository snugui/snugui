"use client"

import * as React from "react"

import { Button } from "@/components/snug/button"
import { SelectField } from "@/components/snug/select-field"
import { TextField } from "@/components/snug/text-field"

const teams = ["Design", "Growth", "Support"].map((name) => ({
  value: name,
  label: name,
}))

export default function Example() {
  const [problem, setProblem] = React.useState("")
  return (
    <form
      noValidate
      className="grid w-full max-w-sm gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        const email = String(new FormData(event.currentTarget).get("email"))
        setProblem(email.includes("@") ? "" : "Fill in an email")
      }}
    >
      <TextField label="Name" name="name" required />
      <TextField
        label="Email"
        name="email"
        type="email"
        required
        error={problem}
        onValueChange={() => setProblem("")}
      />
      <SelectField label="Team" name="team" options={teams} required />
      <TextField label="Job title" name="job" />
      <Button type="submit" className="mt-1 justify-self-start">
        Send the invite
      </Button>
    </form>
  )
}
