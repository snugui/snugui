"use client"

import { BlogCard } from "@/components/snug/blog-card"

export default function Example() {
  return (
    <BlogCard
      className="w-full max-w-sm"
      href="#orbit-3"
      title="Orbit 3 is here"
      description="June 2"
      text="Agents, a faster inbox and an editor that keeps up with you."
    />
  )
}
