import AddTask from './components/AddTask';
import Tasks from './components/Tasks';
import { useEffect, useState } from 'react';
import { v4 } from 'uuid';

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );

  function onTaskClick(taskID) {
    const newTasks = tasks.map((task) => {

      //PRECISO ATUALIZAR A TAREFA CLICADA
        if (task.id === taskID) {
          return { ...task, isCompleted: !task.isCompleted };
        }
        //------------------------

        return task;
    });



    setTasks(newTasks);
  }

  function onDeleteTask(taskID) {
    const newTasks = tasks.filter((task) => task.id !== taskID);
    setTasks(newTasks);
  }

  function onAddTask(title, description) {
    const newTask = {
      id: v4(),
      title: title,
      description: description,
      isCompleted: false,
    };

    setTasks([...tasks, newTask]);
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    const fetchTasks = async () => {    //Chamar API
    const response = await fetch('htttps://jsonplaceholder.typicode.com/todos?_limit=10', {
      method: 'GET',
    });
    const data = await response.json();
    setTasks(data);
  }

    fetchTasks();
}, []);

  return (
    <div className='w-screen h-screen bg-slate-500 flex justify-center p-6'>
      <div className='w-[500px] space-y-4'>
        <h1 className="text-3xl text-slate-100 font-bold text-center">Gerenciador de tarefas</h1>
        <AddTask onAddTask={onAddTask} />
        <Tasks tasks={tasks} 
        onTaskClick={onTaskClick} 
        onDeleteTask={onDeleteTask} /> 
      </div>
    </div>
  );
}

export default App;