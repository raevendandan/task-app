import { useParams, useNavigate } from "react-router-dom";

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Task not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-sky-100 via-teal-100 to-cyan-100 flex items-center justify-center px-4">

   
      <div className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-2xl">

       
        <h1 className="text-2xl font-bold text-gray-700 text-center mb-6">
          {task.title}
        </h1>

        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">

          <h2 className="font-semibold text-gray-600 mb-2">
            Task Details
          </h2>

          <p className="text-gray-700 mb-6 leading-relaxed">
            {task.details}
          </p>

          <div className="flex justify-between items-center">
            <p className="text-sm font-semibold text-teal-600">
              Due: {new Date(task.date).toDateString()}
            </p>

            
          </div>

        </div>

      </div>
    </div>
  );
}
