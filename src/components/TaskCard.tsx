import { Dispatch, SetStateAction } from "react";
import { Task } from "../app/tasks/page";

type Props = {
  task: Task;
  setTasks: Dispatch<SetStateAction<Task[]>>;
};
export default function TaskCard({ task, setTasks }: Props) {
  return (
    <div className="task-card">
      <p>{task.title}</p>
      <input
        type="checkbox"
        checked={task.isCompleted}
        onChange={() => {
          setTasks((prevTasks) => {
            return prevTasks.map((t) => {
              if (t.id === task.id) {
                return { ...t, isCompleted: !t.isCompleted };
              }
              return t;
            });
          });
        }}
      />
      <button
        onClick={() => {
          setTasks((prevTasks) => {
            return prevTasks.filter((t) => t.id !== task.id);
          });
        }}
      >
        Delete
      </button>
    </div>
  );
}
