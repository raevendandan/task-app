import { Link } from "react-router-dom";

export default function TaskCard({ task, onDelete }) {
  return (
    <div className="flex justify-between items-center bg-gray-200 rounded-xl px-4 py-2 my-2">
      <Link to={`/tasks/${task.id}`} className="font-semibold">
        {task.title}
      </Link>

      <div className="flex items-center gap-4">
        <span className="text-sm">
          Due: {new Date(task.date).toDateString()}
        </span>

        <Link to={`/edit/${task.id}`} className="text-blue-600">
          Edit
        </Link>

        <button
          onClick={() => onDelete(task.id)}
          className="text-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
