"use client"

import { ImageGallery } from "@/components/snug/image-gallery"

export default function Example() {
  return (
    <ImageGallery
      className="w-full max-w-lg"
      photos={[
        {
          src: "/demo/workflow.svg",
          alt: "A workflow",
          description: "An agent with four steps",
        },
        { src: "/demo/analytics.svg", alt: "A chart of active users" },
      ]}
    />
  )
}
