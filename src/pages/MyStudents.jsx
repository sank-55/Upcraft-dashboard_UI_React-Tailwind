import React from "react";
import Sidebar from "../components/Sidebar";

export default function MyStudents() {
  const students = new Array(12).fill(0).map((_,i)=>({
    name: `Student ${i+1}`, course: "Piano Basics", next: `${22+i} July`
  }));

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6">
        <Sidebar />
        <main className="flex-1">
          <h1 className="text-2xl font-bold mb-4">My Students</h1>
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <table className="w-full text-sm">
              <thead className="text-slate-400 text-left"><tr><th>Name</th><th>Course</th><th>Next Lesson</th></tr></thead>
              <tbody>
                {students.map((s,i)=>(
                  <tr key={i} className={i%2?'bg-slate-50':''}><td className="py-2">{s.name}</td><td>{s.course}</td><td>{s.next}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
