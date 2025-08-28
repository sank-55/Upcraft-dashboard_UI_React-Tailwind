import React from "react";
import Sidebar from "../components/Sidebar";

export default function MyCourses(){
  const courses = ['Intro to Piano','Rhythm Basics','Advanced Chords'];
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6">
        <Sidebar />
        <main className="flex-1">
          <h1 className="text-2xl font-bold mb-4">My Courses</h1>
          <div className="grid grid-cols-3 gap-4">
            {courses.map((c,i)=>(
              <div className="bg-white p-5 rounded-2xl shadow-sm" key={i}>
                <div className="font-semibold">{c}</div>
                <div className="text-sm text-slate-500 mt-2">Lessons: 12</div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
