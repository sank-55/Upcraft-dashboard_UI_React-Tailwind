import React from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { User, ClipboardList, Calendar, Music, Play, DollarSign, LogOut } from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${
      isActive ? "bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-md" : "text-slate-700 hover:bg-slate-100"
    }`;

  function handleScrollOrNavigate(id, route) {
    if (pathname === "/") {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      else navigate(route);
    } else {
      navigate(route);
    }
  }

  return (
    <aside className="w-64 bg-white rounded-2xl shadow-sm p-4 flex flex-col gap-6 h-[calc(100vh-2rem)] sticky top-4">
      <div className="text-2xl font-bold text-purple-600">UPKRAFT</div>

      <nav className="flex-1">
        <ul className="space-y-2">
          <li>
            <button onClick={() => handleScrollOrNavigate("hero", "/")} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm bg-gradient-to-r from-violet-500 to-purple-600 text-white w-full">
              <User size={18} /> <span className="font-medium">Home</span>
            </button>
          </li>
          <li>
            <button onClick={() => handleScrollOrNavigate("students", "/students")} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 w-full">
              <User size={16}/> <span>My Students</span>
            </button>
          </li>
          <li>
            <button onClick={() => handleScrollOrNavigate("courses", "/courses")} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 w-full">
              <ClipboardList size={16}/> <span>My Courses</span>
            </button>
          </li>
          <li>
            <button onClick={() => handleScrollOrNavigate("calendar", "/calendar")} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 w-full">
              <Calendar size={16}/> <span>Calendar</span>
            </button>
          </li>
          <li>
            <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 w-full"><Music size={16}/> <span>Music Library</span></a>
          </li>
          <li>
            <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 w-full"><Play size={16}/> <span>Practice Studio</span></a>
          </li>
          <li>
            <button onClick={() => handleScrollOrNavigate("payment", "/payment")} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 w-full">
              <DollarSign size={16}/> <span>Payment Summary</span>
            </button>
          </li>
          <li>
            <button onClick={() => handleScrollOrNavigate("refer", "/refer")} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 w-full">
              <ClipboardList size={16}/> <span>Refer & Earn</span>
            </button>
          </li>
        </ul>
      </nav>

      <div className="mt-auto">
        <button className="w-full p-2 rounded-lg bg-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <LogOut size={16} /> <span>Logout</span>
          </div>
          <span className="text-sm text-slate-500">v1.0</span>
        </button>
      </div>
    </aside>
  );
}
