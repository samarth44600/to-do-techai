import TaskForm from "./TaskForm";
import TaskCard from "./TaskCard";
import { useTasks } from "@/src/context/taskContext";

export default function TaskList() {
  const { tasks } = useTasks();

  return (
    <div className="task-list">
      <TaskForm />
      <div>
        {tasks.length > 0 ? (
          tasks.map((task) => <TaskCard task={task} key={task.id} />)
        ) : (
          <p className="muted-text">No tasks available. Please add a task.</p>
        )}
      </div>
    </div>
  );
}
