import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const linkStyle = (path) =>
    `relative px-4 py-2 font-medium transition duration-300 ${
      location.pathname === path
        ? "text-white"
        : "text-white/80 hover:text-white"
    }`;

  return (
    <nav className="bg-linear-to-r from-teal-500 via-cyan-500 to-sky-500 shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3">

        
        <Link
          to="/"
          className="text-2xl font-bold text-white tracking-wide hover:scale-105 transition"
        >
          Task App
        </Link>

            
          <Link to="/tasks" className={linkStyle("/tasks")}>
            All Tasks

           
            <span
              className={`absolute left-0 bottom-0 h-1 bg-white transition-all duration-300 ${
                location.pathname === "/tasks"
                  ? "w-full"
                  : "w-0 hover:w-full"
              }`}
            />
          </Link>
        </div>

      
    </nav>
  );
}
