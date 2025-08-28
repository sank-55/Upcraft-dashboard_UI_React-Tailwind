import React from "react";
import Sidebar from "../components/Sidebar";

export default function CalendarPage(){
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6">
        <Sidebar />
        <main className="flex-1">
          <h1 className="text-2xl font-bold mb-4">Calendar</h1>
          <div className="bg-white p-6 rounded-2xl shadow-sm"> calendar widget placeholder (add FullCalendar or other)</div>
        </main>
      </div>
    </div>
  );
}
