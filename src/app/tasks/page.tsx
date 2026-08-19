"use client";
import TaskList from "@/src/components/TaskList";
import { TaskProvider } from "@/src/context/taskContext";

export default function TaskPage() {
  return (
    <TaskProvider>
      <TaskList />
    </TaskProvider>
  );
}