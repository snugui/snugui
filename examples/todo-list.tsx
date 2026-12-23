"use client"

import * as React from "react"

import { TodoList, type Task } from "@/components/snug/blocks/todo-list"

const first: Task[] = [
  { id: "1", title: "Review the pull request", day: "2026-06-30" },
  { id: "2", title: "Answer Emma", day: "2026-06-29" },
  { id: "3", title: "Update the docs" },
  { id: "4", title: "Send the invoice to Fernway", done: true },
]

export default function Example() {
  const [tasks, setTasks] = React.useState(first)
  return (
    <TodoList
      className="w-full max-w-md"
      // Leave this out to use the real day.
      today="2026-06-30"
      tasks={tasks}
      onTasksChange={setTasks}
    />
  )
}
