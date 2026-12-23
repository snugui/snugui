"use client"

import * as React from "react"
import { CheckIcon, CircleIcon } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/snug/button"
import { DatePicker } from "@/components/snug/date-picker"
import { RadioCards } from "@/components/snug/radio-cards"
import { SelectField } from "@/components/snug/select-field"
import { SwitchField } from "@/components/snug/switch-field"
import { TextField } from "@/components/snug/text-field"

function Jump({
  to,
  done,
  children,
}: {
  to: React.RefObject<HTMLElement | null>
  done: boolean
  children: string
}) {
  return (
    <li className="flex">
      <Button
        size="sm"
        variant="ghost"
        className={done ? "text-muted-foreground" : undefined}
        // Without this, a mouse hides the ring that shows where you land.
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => to.current?.focus()}
      >
        {done ? <CheckIcon aria-label="Done" /> : <CircleIcon />}
        {children}
      </Button>
    </li>
  )
}

export default function Example() {
  const [name, setName] = React.useState("")
  const [room, setRoom] = React.useState("")
  const [day, setDay] = React.useState("")
  const [time, setTime] = React.useState("")
  const [rules, setRules] = React.useState(false)
  const missing = [name.trim(), room, day, time, rules].filter((one) => !one)

  const nameRef = React.useRef<HTMLInputElement>(null)
  const roomRef = React.useRef<HTMLButtonElement>(null)
  const dayRef = React.useRef<HTMLInputElement>(null)
  const timeRef = React.useRef<HTMLElement>(null)
  const rulesRef = React.useRef<HTMLElement>(null)

  return (
    <div className="grid w-full max-w-md gap-2">
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {missing.length ? `${missing.length} still missing` : "All set"}
      </p>
      <ul className="-ms-2.5 mb-4">
        <Jump to={nameRef} done={!!name.trim()}>
          Fill in your name
        </Jump>
        <Jump to={roomRef} done={!!room}>
          Pick a room
        </Jump>
        <Jump to={dayRef} done={!!day}>
          Pick a day
        </Jump>
        <Jump to={timeRef} done={!!time}>
          Choose how long
        </Jump>
        <Jump to={rulesRef} done={rules}>
          Accept the house rules
        </Jump>
      </ul>
      <TextField
        ref={nameRef}
        label="Your name"
        value={name}
        onValueChange={setName}
      />
      <SelectField
        ref={roomRef}
        label="Room"
        options={[
          { value: "day", label: "Daylight", description: "Up to 8 people" },
          { value: "sound", label: "Sound", description: "Up to 3 people" },
        ]}
        value={room}
        onValueChange={setRoom}
      />
      <DatePicker
        ref={dayRef}
        label="Day"
        today="2026-06-16"
        value={day}
        onValueChange={setDay}
      />
      <RadioCards
        ref={timeRef}
        className="mt-4"
        label="How long?"
        options={[
          { value: "half", label: "Half a day", trailing: "$180" },
          { value: "full", label: "The whole day", trailing: "$320" },
        ]}
        value={time}
        onValueChange={setTime}
      />
      <SwitchField
        ref={rulesRef}
        label="House rules"
        checkedDescription="You leave it the way you found it"
        uncheckedDescription="Turn it on to accept them"
        checked={rules}
        onCheckedChange={setRules}
      />
      <Button
        disabled={missing.length > 0}
        onClick={() => toast(`The room is yours, ${name}`)}
        className="justify-self-start"
      >
        Book it
      </Button>
    </div>
  )
}
