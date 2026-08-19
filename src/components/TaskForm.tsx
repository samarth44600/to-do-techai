import { Dispatch, SetStateAction } from "react";
import { Task } from "../app/tasks/page";

type Props = {
  setTasks: Dispatch<SetStateAction<Task[]>>;
};

export default function TaskForm({ setTasks }: Props) {
  const handleAddTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const task = formData.get("task") as string;
    console.log({ task });

    if (task) {
      setTasks((prevTasks) => [
        ...prevTasks,
        { id: crypto.randomUUID(), title: task, isCompleted: false },
      ]);
      e.currentTarget.reset();
    }
  };

  return (
    <form onSubmit={handleAddTask}>
      <input type="text" name="task" placeholder="Enter a task" />
      <button type="submit">Add Task</button>
    </form>
  );
}
