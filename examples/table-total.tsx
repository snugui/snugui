"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/snug/table"

export default function Example() {
  return (
    <Table className="max-w-md">
      <TableHeader>
        <TableRow>
          <TableHead>What</TableHead>
          <TableHead className="text-end">Price</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Pro plan, 24 seats</TableCell>
          <TableCell className="text-end tabular-nums">$288</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Extra storage</TableCell>
          <TableCell className="text-end tabular-nums">$20</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Together</TableCell>
          <TableCell className="text-end tabular-nums">$308</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
