"use client"

import { BlogCard } from "@/components/snug/blog-card"

export default function Example() {
  return (
    <BlogCard
      className="w-full max-w-sm"
      href="#speed"
      title="How we cut load time in half"
      description="June 12, 4 minutes to read"
      text="Most of the wait was one request we didn't need. Here is how we found it, and what we do now to keep pages fast."
      image={
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/demo/dashboard.svg" alt="" />
      }
    />
  )
}
