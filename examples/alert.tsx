import { CircleAlertIcon, PartyPopperIcon } from "lucide-react"

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/snug/alert"
import { Button } from "@/components/snug/button"

export default function Example() {
  return (
    <div className="grid w-full max-w-lg gap-3">
      <Alert variant="positive">
        <PartyPopperIcon />
        <AlertTitle>Your first customer</AlertTitle>
        <AlertDescription>
          Emma started a Pro plan for $48 a month.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CircleAlertIcon />
        <AlertTitle>Your card was declined</AlertTitle>
        <AlertDescription>Use another one before Jul 4.</AlertDescription>
        <AlertAction>
          <Button size="sm" variant="secondary">
            Change card
          </Button>
        </AlertAction>
      </Alert>
    </div>
  )
}
