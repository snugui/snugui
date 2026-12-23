import { AspectRatio } from "@/components/snug/aspect-ratio"

export default function Example() {
  return (
    <div className="w-full max-w-sm">
      <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/demo/chat.svg"
          alt="A chat with an assistant"
          className="size-full object-cover"
        />
      </AspectRatio>
    </div>
  )
}
