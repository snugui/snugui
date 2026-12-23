"use client"

import * as React from "react"

import { Card } from "@/components/snug/card"
import { SortableHead } from "@/components/snug/sortable-head"
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/snug/table"

const endpoints = [
  { name: "/api/chat", ms: 214 },
  { name: "/api/search", ms: 96 },
  { name: "/api/export", ms: 1840 },
  { name: "/api/health", ms: 3 },
]

export default function Example() {
  const [order, setOrder] = React.useState<"up" | "down">("up")
  const rows = endpoints.toSorted((a, b) =>
    order === "up" ? a.ms - b.ms : b.ms - a.ms
  )
  return (
    <Card className="w-full max-w-md gap-0 px-3 py-2">
      <Table>
        <TableHeader>
          <TableRow>
            <SortableHead onSort={() => {}}>Endpoint</SortableHead>
            <SortableHead
              right
              order={order}
              onSort={() => setOrder(order === "up" ? "down" : "up")}
            >
              Latency
            </SortableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.name}>
              <TableCell className="font-medium">{row.name}</TableCell>
              <TableCell className="text-end tabular-nums">
                {row.ms} ms
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
