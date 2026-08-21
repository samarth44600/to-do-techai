"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
}

// 1. Describe what our "box" will contain
type TaskContextType = {
  tasks: Task[];
  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
};

// 2. Create the box itself. Starts as undefined until the Provider fills it.
const TaskContext = createContext<TaskContextType | undefined>(undefined);

// 3. The Provider component - this holds the actual state and logic
export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load tasks from localStorage once, when the app starts
  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
    setIsLoaded(true);
  }, []);

  // Save tasks to localStorage whenever they change (but not before loading)
  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks, isLoaded]);

  // Add a new task
  const addTask = (title: string) => {
    setTasks((prevTasks) => [
      ...prevTasks,
      { id: crypto.randomUUID(), title, isCompleted: false },
    ]);
  };

  // Toggle a task's completed state (checked/unchecked)
  const toggleTask = (id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((t) =>
        t.id === id ? { ...t, isCompleted: !t.isCompleted } : t,
      ),
    );
  };

  // Delete a task
  const handleDeleteTask = (id: string) => {
    setTasks((prevTasks) => prevTasks.filter((t) => t.id !== id));
  };

  // 4. Whatever we put here is what components will be able to access
  return (
    <TaskContext.Provider
      value={{ tasks, addTask, toggleTask, deleteTask: handleDeleteTask }}
    >
      {children}
    </TaskContext.Provider>
  );
}

// 5. A custom hook so components can easily use the context
export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used inside a TaskProvider");
  }
  return context;
}
