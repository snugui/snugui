"use client"

import * as React from "react"
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core"
import { restrictToVerticalAxis } from "@dnd-kit/modifiers"
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { GripVerticalIcon } from "lucide-react"

import { useValue } from "@/components/snug/hooks/use-value"
import type { Look } from "@/components/snug/lib/look"
import type { Motion } from "@/components/snug/lib/motion"
import { cn } from "cn"

type SortItem = {
  id: string
  label: string
  description?: string
  /** On the right. */
  trailing?: React.ReactNode
}

type SortableListProps = {
  label: string
  items?: SortItem[]
  defaultItems?: SortItem[]
  onItemsChange?: (items: SortItem[]) => void
  /** Shows the place of each one, for when the order is a ranking. */
  numbered?: boolean
  look?: Look
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  className?: string
}

function Row({
  item,
  place,
  numbered,
}: {
  item: SortItem
  place: number
  numbered: boolean
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id })
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn(
        "relative flex items-center gap-2 rounded-xl py-2.5 ps-1.5 pe-3 motion-reduce:transition-none!",
        isDragging && "z-10 floating"
      )}
    >
      <button
        ref={setActivatorNodeRef}
        type="button"
        {...attributes}
        {...listeners}
        aria-label={`Move ${item.label}`}
        className="grid h-9 w-7 shrink-0 cursor-grab touch-none place-items-center rounded-lg text-foreground/30 transition-colors duration-150 outline-none hover:text-foreground/70 focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing"
      >
        <GripVerticalIcon className="size-4" />
      </button>
      {numbered && (
        <span className="w-5 shrink-0 text-sm text-muted-foreground tabular-nums">
          {place}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] leading-5 font-medium tracking-[-0.01em]">
          {item.label}
        </span>
        {item.description && (
          <span className="block truncate text-sm leading-5 text-muted-foreground">
            {item.description}
          </span>
        )}
      </span>
      {item.trailing}
    </li>
  )
}

/** Put things in order by dragging. Space and the arrow keys work too. */
function SortableList({
  label,
  items: given,
  defaultItems = [],
  onItemsChange,
  numbered = false,
  look,
  motion,
  className,
}: SortableListProps) {
  const id = React.useId()
  const [items, setItems] = useValue(given, defaultItems, onItemsChange)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )
  return (
    <div
      data-snug="sortable-list"
      data-look={look}
      data-motion={motion}
      className={cn("surface px-(--look-pad,0.5rem) py-2", className)}
    >
      <DndContext
        id={id}
        sensors={sensors}
        collisionDetection={closestCenter}
        modifiers={[restrictToVerticalAxis]}
        onDragEnd={({ active, over }) => {
          if (!over || active.id === over.id) return
          setItems(
            arrayMove(
              items,
              items.findIndex((item) => item.id === active.id),
              items.findIndex((item) => item.id === over.id)
            )
          )
        }}
      >
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          <ol aria-label={label}>
            {items.map((item, index) => (
              <Row
                key={item.id}
                item={item}
                place={index + 1}
                numbered={numbered}
              />
            ))}
          </ol>
        </SortableContext>
      </DndContext>
    </div>
  )
}

export { SortableList, type SortItem, type SortableListProps }
