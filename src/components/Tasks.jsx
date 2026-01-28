import { ChevronRightIcon } from "lucide-react";

function Tasks(props) {
  return (
    <ul className="space-y-2 p-6 bg-slate-200 rounded-md shadow">
      {props.tasks.map((task) => (
        <li key={task.id}className="flex gap-2">
        <button onClick={() => props.onTaskClick(task.id)} className={'!bg-slate-400 text-left w-full text-white p-2    rounded-md ' + (task.isCompleted ? '!bg-green-500' : '') + (task.isCompleted ? ' line-through' : '')}>
          {task.title}
        </button>

        <button className="!bg-slate-400 text-white p-2 rounded-md"><ChevronRightIcon /></button> 
        {/* // Icon from lucide-react */}
        </li>
      ))}
    </ul>
  );
}

export default Tasks;
