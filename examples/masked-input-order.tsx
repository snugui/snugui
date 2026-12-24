"use client"

import * as React from "react"

import { MaskedInput } from "@/components/snug/masked-input"

const orders: Record<string, string> = {
  "204518": "Shipped on June 14 to Emma Davis",
  "204522": "Waits for a payment",
}

export default function Example() {
  const [order, setOrder] = React.useState({ plain: "204518", complete: true })
  return (
    <div className="w-full max-w-sm">
      <MaskedInput
        label="Order number"
        mask="ORD-000000"
        value={order.plain}
        onValueChange={(plain, { complete }) => setOrder({ plain, complete })}
      />
      <p aria-live="polite" className="mt-3 px-5 text-sm text-muted-foreground">
        {order.complete
          ? (orders[order.plain] ?? "There is no order with this number")
          : "You find it at the top of your receipt"}
      </p>
    </div>
  )
}
