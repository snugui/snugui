"use client"

import { ImageGallery } from "@/components/snug/image-gallery"

export default function Example() {
  return (
    <ImageGallery
      className="w-full max-w-md"
      photos={[
        {
          src: "/demo/dashboard.svg",
          alt: "A dashboard",
          description: "Oiled twice",
        },
        {
          src: "/demo/chat.svg",
          alt: "A chat with the assistant",
          description: "Holds 250 ml",
        },
        { src: "/demo/workflow.svg", alt: "A workflow" },
        { src: "/demo/analytics.svg", alt: "A chart of active users" },
        { src: "/demo/hook.svg", alt: "Three brass hooks" },
      ]}
    />
  )
}
