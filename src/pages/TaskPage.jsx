import { ChevronLeftCircleIcon } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function TaskPage() {
const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");

  return (
    <div className="h-screen w-screen bg-slate-500 p-6">
      <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
        <div className="w-[500px] space-y-4">
          <div className="flex justify-center relative items-center gap-4">

            <button onClick={() => navigate(-1)} className="absolute left-0 top-0 bottom-0">
                <ChevronLeftCircleIcon />
            </button>
            
            <h1 className="text-3xl text-slate-100 font-bold text-center">
              Detalhes da Tarefa
            </h1>
          </div>

          <div className="bg-slate-200 text-center p-6 rounded-md shadow">
            <h2 className="text-xl font-semibold text-slate-800">{title}</h2>
            <p className="text-slate-700 mt-2">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
