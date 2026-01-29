import { useState } from "react";

function AddTask({onAddTask}) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    return (
    <div className="space-y-2 p-6 bg-slate-200 rounded-md shadow flex flex-col">

        <input className=" outline-slate-400 px-4 py-2" type="text" placeholder="Digite o título da tarefas" value={title} 
        onChange={(e) => setTitle(e.target.value)}/>
        

        <input className=" outline-slate-400 px-4 py-2" type="text" placeholder="Digite a descrição da tarefa" value={description}
        onChange={(e) => setDescription(e.target.value)} />

        <button onClick={() => {
            //verificar se os campos não estão vazios
            if (!title.trim() || !description.trim()) {
                alert("Por favor, preencha todos os campos.");
                return;
            }
            onAddTask(title, description);
            setTitle("");
            setDescription("");
        }}      className="!bg-slate-500 text-white p-2 rounded-md font-medium">
            Adicionar
        </button>

        
    </div>
);
}

export default AddTask;