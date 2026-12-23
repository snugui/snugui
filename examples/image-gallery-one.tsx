"use client"

import { ImageGallery } from "@/components/snug/image-gallery"

export default function Example() {
  return (
    <ImageGallery
      className="w-full max-w-sm"
      photos={[
        {
          src: "/demo/dashboard.svg",
          alt: "A dashboard",
          description: "The new dashboard",
        },
      ]}
    />
  )
}
