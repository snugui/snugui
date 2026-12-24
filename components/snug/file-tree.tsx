"use client"

import * as React from "react"
import { ChevronRightIcon, FileIcon, FolderIcon } from "lucide-react"

import { useValue } from "@/components/snug/hooks/use-value"
import { readKey } from "@/components/snug/lib/direction"
import { cn } from "cn"
import type { Motion } from "@/components/snug/lib/motion"

type TreeNode = {
  id: string
  name: string
  /** Makes it a folder, also when it is empty. */
  children?: TreeNode[]
  icon?: React.ReactNode
  /** On the right, e.g. a size or a date. */
  trailing?: React.ReactNode
}

type FileTreeProps = {
  /** How lively it is. The nearest setting wins. */
  motion?: Motion
  label: string
  nodes: TreeNode[]
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  defaultOpen?: string[]
  className?: string
}

type Line = { node: TreeNode; depth: number; parent?: string }

function flatten(
  nodes: TreeNode[],
  open: Set<string>,
  depth = 0,
  parent?: string
): Line[] {
  return nodes.flatMap((node) => [
    { node, depth, parent },
    ...(node.children && open.has(node.id)
      ? flatten(node.children, open, depth + 1, node.id)
      : []),
  ])
}

/** A button or a link of yours in `trailing` keeps its own presses and keys. */
const isOwn = (event: React.SyntheticEvent<HTMLElement>) =>
  !!(event.target as HTMLElement).closest("button, a, input, select")

/** Folders inside folders. The arrow keys work the way they do on a computer. */
function FileTree({
  motion,
  label,
  nodes,
  value: given,
  defaultValue = "",
  onValueChange,
  defaultOpen = [],
  className,
}: FileTreeProps) {
  const [value, setValue] = useValue(given, defaultValue, onValueChange)
  const [open, setOpen] = React.useState(() => new Set(defaultOpen))
  const [near, setNear] = React.useState<string>()
  const list = React.useRef<HTMLUListElement>(null)
  const lines = flatten(nodes, open)
  // One stop for the Tab key: where you were, what is picked, or the first one.
  const stop =
    [near, value].find((id) => lines.some((line) => line.node.id === id)) ??
    lines[0]?.node.id

  const toggle = (id: string, on = !open.has(id)) =>
    setOpen((now) => {
      const next = new Set(now)
      if (on) next.add(id)
      else next.delete(id)
      return next
    })
  const go = (index: number) => {
    const line = lines[Math.min(lines.length - 1, Math.max(0, index))]
    setNear(line!.node.id)
    list.current
      ?.querySelector<HTMLElement>(`[data-id="${CSS.escape(line!.node.id)}"]`)
      ?.focus()
  }

  return (
    <ul
      ref={list}
      role="tree"
      aria-label={label}
      data-motion={motion}
      data-snug="file-tree"
      className={cn("text-sm", className)}
    >
      {lines.map(({ node, depth, parent }, index) => {
        const folder = !!node.children
        const opened = folder && open.has(node.id)
        return (
          <li
            key={node.id}
            role="treeitem"
            data-id={node.id}
            aria-level={depth + 1}
            aria-expanded={folder ? opened : undefined}
            aria-selected={node.id === value}
            tabIndex={node.id === stop ? 0 : -1}
            onFocus={() => setNear(node.id)}
            onClick={(event) => {
              if (isOwn(event)) return
              if (folder) toggle(node.id)
              else setValue(node.id)
            }}
            onKeyDown={(event) => {
              if (isOwn(event)) return
              const moves: Record<string, () => void> = {
                ArrowDown: () => go(index + 1),
                ArrowUp: () => go(index - 1),
                Home: () => go(0),
                End: () => go(lines.length - 1),
                ArrowRight: () => {
                  if (folder && !opened) toggle(node.id, true)
                  else if (opened && node.children?.length) go(index + 1)
                },
                ArrowLeft: () => {
                  if (opened) toggle(node.id, false)
                  else if (parent)
                    go(lines.findIndex((line) => line.node.id === parent))
                },
                Enter: () => (folder ? toggle(node.id) : setValue(node.id)),
                " ": () => (folder ? toggle(node.id) : setValue(node.id)),
              }
              const act = moves[readKey(event)]
              if (act) {
                event.preventDefault()
                act()
              } else if (
                event.key.length === 1 &&
                !event.metaKey &&
                !event.ctrlKey
              ) {
                // Typing a letter jumps to the next name that starts with it.
                const letter = event.key.toLowerCase()
                const order = [
                  ...lines.slice(index + 1),
                  ...lines.slice(0, index + 1),
                ]
                const hit = order.find((line) =>
                  line.node.name.toLowerCase().startsWith(letter)
                )
                if (hit) go(lines.indexOf(hit))
              }
            }}
            style={{ paddingInlineStart: `${depth * 1.25 + 0.5}rem` }}
            className={cn(
              "relative flex h-9 cursor-(--cursor) items-center gap-2 rounded-[10px] pe-3 transition-colors duration-150 outline-none select-none hover:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
              node.id === value && "bg-foreground/7 font-medium"
            )}
          >
            <ChevronRightIcon
              aria-hidden
              className={cn(
                "size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none",
                opened && "rotate-[calc(90deg*var(--dir,1))]",
                !folder && "invisible"
              )}
            />
            <span
              aria-hidden
              className="shrink-0 text-muted-foreground [&_svg]:size-4"
            >
              {node.icon ?? (folder ? <FolderIcon /> : <FileIcon />)}
            </span>
            <span className="min-w-0 flex-1 truncate">{node.name}</span>
            {node.trailing && (
              <span className="shrink-0 font-normal text-muted-foreground tabular-nums">
                {node.trailing}
              </span>
            )}
            {opened && node.children?.length === 0 && (
              <span className="text-muted-foreground">Empty</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export { FileTree, type FileTreeProps, type TreeNode }
