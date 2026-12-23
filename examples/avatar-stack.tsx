import { AvatarStack } from "@/components/snug/avatar-stack"

export default function Example() {
  return (
    <div className="flex items-center gap-3 text-sm">
      <AvatarStack
        max={3}
        people={[
          "Carlos Rodriguez",
          "Aisha Adler",
          "Hugo Bianchi",
          "Diego Fischer",
          "Maya Johnson",
        ]}
      />
      Carlos and 4 others
    </div>
  )
}
