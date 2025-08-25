import { useState } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logoutUser } from "../store/slices/auth/auth.slice";
import { Toaster } from "react-hot-toast";
import {
  MdDashboard,
  MdLocalHospital,
  MdPeople,
  MdAssignment,
  MdSchedule,
  MdNote,
  MdMessage,
  MdLogout,
} from "react-icons/md";

const sidebarItems = [
  { name: "Dashboard", icon: <MdDashboard />, path: "/doctor/dashboard" },
  { name: "OPD Checkup", icon: <MdLocalHospital />, path: "/doctor/opd" },
  { name: "Patient Details", icon: <MdPeople />, path: "/doctor/patients" },
  { name: "Round Checkout", icon: <MdAssignment />, path: "/doctor/rounds" },
  { name: "My Schedule", icon: <MdSchedule />, path: "/doctor/schedule" },
  { name: "Notes", icon: <MdNote />, path: "/doctor/notes" },
];

const sidebarBottom = [
  { name: "Messages", icon: <MdMessage />, path: "/doctor/messages" },
  { name: "Logout", icon: <MdLogout />, action: "logout" },
];

export const Doctorlayout = () => {
  const [hovered, setHovered] = useState<string | null>(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-900">
      {/* Sidebar */}
      <aside className="flex flex-col justify-between items-center bg-gray-800 shadow-2xl w-16 h-screen py-6 relative">
        <div>
          {sidebarItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="flex items-center gap-4 mb-6 group"
              onMouseEnter={() => setHovered(item.name)}
              onMouseLeave={() => setHovered(null)}
            >
              <span className="text-2xl text-amber-400 group-hover:text-amber-300 transition-all duration-200">
                {item.icon}
              </span>
              <span
                className={`text-amber-100 font-medium absolute left-24 bg-gray-800 px-3 py-1 rounded shadow-lg transition-opacity duration-300 ${
                  hovered === item.name ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                style={{ minWidth: "120px" }}
              >
                {item.name}
              </span>
            </Link>
          ))}
        </div>
        <div>
          {sidebarBottom.map((item) =>
            item.action === "logout" ? (
              <button
                key={item.name}
                onClick={handleLogoutClick}
                className="flex items-center gap-4 mb-6 group w-full"
                onMouseEnter={() => setHovered(item.name)}
                onMouseLeave={() => setHovered(null)}
              >
                <span className="text-2xl text-amber-400 group-hover:text-amber-300 transition-all duration-200">
                  {item.icon}
                </span>
                <span
                  className={`text-amber-100 font-medium absolute left-24 bg-gray-800 px-3 py-1 rounded shadow-lg transition-opacity duration-300 ${
                    hovered === item.name ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                  style={{ minWidth: "120px" }}
                >
                  {item.name}
                </span>
              </button>
            ) : (
              <Link
                key={item.name}
                to={item.path}
                className="flex items-center gap-4 mb-6 group"
                onMouseEnter={() => setHovered(item.name)}
                onMouseLeave={() => setHovered(null)}
              >
                <span className="text-2xl text-amber-400 group-hover:text-amber-300 transition-all duration-200">
                  {item.icon}
                </span>
                <span
                  className={`text-amber-100 font-medium absolute left-24 bg-gray-800 px-3 py-1 rounded shadow-lg transition-opacity duration-300 ${
                    hovered === item.name ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                  style={{ minWidth: "120px" }}
                >
                  {item.name}
                </span>
              </Link>
            )
          )}
        </div>
      </aside>
      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-start py-10 px-8">
        <h1 className="text-4xl font-bold text-amber-400 mb-8 animate-fade-in">Doctor Portal</h1>
        <div className="w-full max-w-4xl bg-gray-800 rounded-xl shadow-lg p-6 min-h-[60vh]">
          <Outlet />
        </div>
        <Toaster />
      </main>
      {/* Custom animation keyframes */}
      <style>
        {`
          .animate-fade-in {
            animation: fade-in 1s ease;
          }
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(20px);}
            to { opacity: 1; transform: translateY(0);}
          }
        `}
      </style>
    </div>
  );
};