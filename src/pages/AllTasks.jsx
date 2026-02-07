import { useEffect, useState } from "react";
import TaskCard from "../components/TaskCard";

export default function AllTasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const storedTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(storedTasks);
  }, []);

  const deleteTask = (id) => {
    const updated = tasks.filter((t) => t.id !== id);

    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-sky-100 via-teal-100 to-cyan-100 flex justify-center px-4 py-10">

      
      <div className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-3xl">

        
        <h1 className="text-2xl font-bold text-gray-700 text-center mb-6">
          Your Tasks
        </h1>

        
        {tasks.length === 0 && (
          <div className="text-center text-gray-500 py-10">
            <p className="text-lg font-medium">No tasks. </p>
          </div>
        )}

       
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={deleteTask}
            />
          ))}
        </div>

      </div>
    </div>
  );
}
