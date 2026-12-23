"use client"

import { Checkbox } from "@/components/snug/checkbox"
import { DirectionProvider } from "@/components/snug/direction"

export default function Example() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex items-center gap-3 text-sm">
        <Checkbox id="rtl" defaultChecked />
        <label htmlFor="rtl">يعمل من اليمين إلى اليسار</label>
      </div>
    </DirectionProvider>
  )
}
