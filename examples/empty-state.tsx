import { Button } from "@/components/snug/button"
import { EmptyState } from "@/components/snug/empty-state"

export default function Example() {
  return (
    <EmptyState
      className="w-full max-w-md"
      title="No customers yet"
      description="They show up here on their own after they sign up."
      action={<Button variant="secondary">Copy sign up link</Button>}
    />
  )
}
