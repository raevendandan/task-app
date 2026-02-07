import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const storedTasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

  const task = storedTasks.find((t) => t.id === id);

  const [form, setForm] = useState(task);

  if (!task) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Task not found.
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedTasks = storedTasks.map((t) =>
      t.id === id ? form : t
    );

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    navigate("/tasks");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-sky-100 via-teal-100 to-cyan-100 flex items-center justify-center px-4">

      {/* Card */}
      <div className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-md">

        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-700 text-center mb-6">
          Edit Task
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Title */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Task Title
            </label>

            <input
              value={form.title}
              required
              className="w-full mt-1 p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />
          </div>

          {/* Date */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Due Date
            </label>

            <input
              type="date"
              value={form.date}
              required
              className="w-full mt-1 p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
            />
          </div>

          {/* Details */}
          <div>
            <label className="text-sm font-medium text-gray-600">
              Task Details
            </label>

            <textarea
              rows="4"
              value={form.details}
              required
              className="w-full mt-1 p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-400 transition resize-none"
              onChange={(e) =>
                setForm({ ...form, details: e.target.value })
              }
            />
          </div>

          {/* Button */}
          <button className="w-full py-3 rounded-xl font-semibold text-white bg-linear-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 transition shadow-md">
            Update Task
          </button>

        </form>
      </div>
    </div>
  );
}
