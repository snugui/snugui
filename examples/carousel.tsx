"use client"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/snug/carousel"

const shades = [
  { name: "Sand", color: "oklch(0.9 0.03 85)" },
  { name: "Coral", color: "oklch(0.72 0.1 45)" },
  { name: "Sky", color: "oklch(0.83 0.06 235)" },
  { name: "Rose", color: "oklch(0.85 0.05 10)" },
]

export default function Example() {
  return (
    <div className="w-full max-w-md px-12">
      <Carousel aria-label="Colors">
        <CarouselContent>
          {shades.map((shade) => (
            <CarouselItem key={shade.name} className="basis-1/2">
              <div
                style={{ backgroundColor: shade.color }}
                className="flex h-36 items-end rounded-2xl p-4 text-sm font-medium text-black/80"
              >
                {shade.name}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}
