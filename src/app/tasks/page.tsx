"use client";
import TaskList from "@/src/components/TaskList";
import { useEffect, useState } from "react";

type Props = {};

export interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
}

export default function TaskPage({}: Props) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false); // NEW: tracks if we've checked localStorage yet

  // Effect 1: Load tasks from localStorage (runs once when page opens)
  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
    setIsLoaded(true); // NEW: mark loading as done, whether or not there was data
  }, []);

  // Effect 2: Save tasks to localStorage (runs whenever tasks changes)
  useEffect(() => {
    if (!isLoaded) return; // NEW: don't save until we've loaded first! avoids overwriting with []
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks, isLoaded]);



  return <TaskList taskList={tasks} setTasks={setTasks} />;
}
