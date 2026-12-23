import { Avatar, AvatarFallback, AvatarImage } from "@/components/snug/avatar"

export default function Example() {
  return (
    <Avatar>
      <AvatarImage src="/demo/avatar.svg" alt="Maya Johnson" />
      <AvatarFallback>MJ</AvatarFallback>
    </Avatar>
  )
}
