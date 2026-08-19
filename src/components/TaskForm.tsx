import { useTasks } from "@/src/context/taskContext";

export default function TaskForm() {
  const { addTask } = useTasks();

  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const task = formData.get("task") as string;

    if (task) {
      addTask(task);
      e.currentTarget.reset();
    }
  };

  return (
    <form onSubmit={handleAddTask} className="task-form">
      <input type="text" name="task" placeholder="Enter a task" autoFocus/>
      <button type="submit">Add Task</button>
    </form>
  );
}