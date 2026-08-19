import { Dispatch, SetStateAction } from "react";
import { Task } from "../app/tasks/page";
import TaskForm from "./TaskForm";
import TaskCard from "./TaskCard";

type Props = {
  taskList: Task[];
  setTasks: Dispatch<SetStateAction<Task[]>>;
};

export default function TaskList({ taskList, setTasks }: Props) {
  return (
    <div>
      
      <TaskForm setTasks={setTasks} />
      <div>
        {taskList.map((task, index) => {
          return <TaskCard setTasks={setTasks} task={task} key={task.id} />;
        })}
      </div>
    </div>
  );
}
