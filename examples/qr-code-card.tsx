"use client"

import { Card } from "@/components/snug/card"
import { QrCode } from "@/components/snug/qr-code"

export default function Example() {
  return (
    <Card className="w-full max-w-xs items-center gap-4 py-7 text-center">
      <QrCode
        value="https://orbit.example/wifi"
        label="Opens the Wi-Fi page"
        className="size-40 p-0"
      />
      <div>
        <p className="font-medium">Free Wi-Fi</p>
        <p className="text-sm text-muted-foreground">Point your phone at it</p>
      </div>
    </Card>
  )
}
