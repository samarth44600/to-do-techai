import { Task, useTasks } from "@/src/context/taskContext";

type Props = {
  task: Task;
};

export default function TaskCard({ task }: Props) {
  const { toggleTask, deleteTask } = useTasks();

  return (
    <div className={"task-card" + (task.isCompleted ? " completed" : "")}>
      <p>{task.title}</p>
      <div className="task-actions">
        <input
          type="checkbox"
          checked={task.isCompleted}
          onChange={() => toggleTask(task.id)}
        />
        <button onClick={() => deleteTask(task.id)} className="delete-btn">Delete</button>
      </div>
    </div>
  );
}
