import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    date: "",
    details: ""
  });

  // ✅ Form validation
  const isFormValid =
    form.title.trim() !== "" &&
    form.date !== "" &&
    form.details.trim() !== "";

  const handleSubmit = (e) => {
    e.preventDefault();

    // Extra safety check
    if (!isFormValid) return;

    const storedTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];

    const newTask = {
      id: Date.now().toString(),
      ...form
    };

    localStorage.setItem(
      "tasks",
      JSON.stringify([...storedTasks, newTask])
    );

    navigate("/tasks");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-teal-100 to-cyan-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-700 text-center mb-6">
          Create New Task
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label className="text-sm text-gray-600 font-medium">
              Task Title
            </label>
            <input
              required
              placeholder="Enter task title"
              className="w-full mt-1 p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />
          </div>

          {/* Date */}
          <div>
            <label className="text-sm text-gray-600 font-medium">
              Due Date
            </label>
            <input
              required
              type="date"
              className="w-full mt-1 p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
            />
          </div>

          {/* Details */}
          <div>
            <label className="text-sm text-gray-600 font-medium">
              Task Details
            </label>
            <textarea
              required
              rows="4"
              placeholder="Enter task details..."
              className="w-full mt-1 p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition resize-none"
              onChange={(e) =>
                setForm({ ...form, details: e.target.value })
              }
            />
          </div>

          
          <button
            disabled={!isFormValid}
            className={`w-full py-3 rounded-xl font-semibold text-white transition shadow-md
              ${
                isFormValid
                  ? "bg-linear-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600"
                  : "bg-gray-300 "
              }`}
          >
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
}
