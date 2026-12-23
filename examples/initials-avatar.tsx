import { InitialsAvatar } from "@/components/snug/initials-avatar"

export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <InitialsAvatar name="Nina Patel" />
      <InitialsAvatar name="Emma Davis" className="size-12 text-base" />
      <InitialsAvatar name="Finn" />
    </div>
  )
}
