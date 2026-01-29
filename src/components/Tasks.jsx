import { ChevronRightIcon, DeleteIcon, Trash } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Tasks({ tasks, onTaskClick, onDeleteTask }) {
  const navigate = useNavigate();

  function onSeeDetailsClick(task) {
    const query = new URLSearchParams();
    query.set("title", task.title);
    query.set("description", task.description);
    navigate(`/task?${query.toString()}`);
  }

  return (
    <ul className="space-y-2 p-6 bg-slate-200 rounded-md shadow">
      {tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
          <button
            onClick={() => onTaskClick(task.id)}
            className={
              `text-left w-full text-white p-2 rounded-md ` +
              (task.isCompleted ? `bg-green-500 line-through` : `bg-slate-400`)
            }
          >
            {task.title}
          </button>

          <button
            onClick={() => onSeeDetailsClick(task)}
            className="!bg-slate-400 text-white p-2 rounded-md"
          >
            <ChevronRightIcon />
          </button>

          <button
            onClick={() => onDeleteTask(task.id)}
            className="!bg-slate-400 text-white p-2 rounded-md"
          >
            <Trash />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
