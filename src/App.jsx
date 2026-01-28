import AddTask from './components/AddTask';
import Tasks from './components/Tasks';
import { useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([
    {id: 1,
    title: 'Estudar React',
    description: "Aprender os conceitos básicos de React e como criar componentes.",
    isCompleted: false,},

    {id: 2,
    title: 'Fazer compras',
    description: "Comprar mantimentos para a semana no supermercado.",
    isCompleted: true,},

    {id: 3,
    title: 'Exercitar-se',
    description: "Fazer uma caminhada de 30 minutos no parque.",
    isCompleted: false,}
  ]);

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

  return (
    <div className='w-screen h-screen bg-slate-500 flex justify-center p-6'>
      <div className='w-[500px]'>
        <h1 className="text-3xl text-slate-100 font-bold text-center">Gerenciador de tarefas</h1>
        <Tasks tasks={tasks} onTaskClick={onTaskClick} />
        <AddTask setTasks={setTasks} />
      </div>
    </div>
  );
}

export default App;