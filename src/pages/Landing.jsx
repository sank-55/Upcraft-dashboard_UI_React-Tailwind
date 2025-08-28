import React from "react";
import Sidebar from "../components/Sidebar";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  const upcoming = new Array(8).fill(0).map((_, i) => ({
    date: `${21 + i} July`,
    time: `${2 + (i % 6)}:00 - ${3 + (i % 6)}:00 PM`,
    course: ["Intro to Piano", "Finger Warmups", "Simple Chords", "Rhythm Basics", "Simple Melodies", "Treble & Bass Clef", "Finger Warmups", "Ear Training"][i % 8],
    student: "Eunice Robel & Arnold Hayes",
  }));

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-6">
          <Sidebar />

          <main className="flex-1 space-y-8">
            {/* HERO / PROFILE */}
            <section id="hero" className="bg-white rounded-2xl p-6 shadow-sm section-snap">
              <div className="grid grid-cols-12 gap-6 items-center">
                <div className="col-span-8">
                  <div className="flex items-center gap-4">
                    <img src="https://i.pravatar.cc/88?img=47" alt="Sherry" className="w-20 h-20 rounded-full border-4 border-violet-50" />
                    <div>
                      <div className="text-xs text-slate-400">Profile</div>
                      <div className="text-2xl font-bold">Sherry Wolf</div>
                      <div className="text-sm text-slate-500">Piano Tutor</div>
                      <div className="flex gap-2 mt-3 text-xs text-slate-600">
                        <div className="px-2 py-0.5 bg-slate-100 rounded">Students 30</div>
                        <div className="px-2 py-0.5 bg-slate-100 rounded">Course 6</div>
                        <div className="px-2 py-0.5 bg-slate-100 rounded">Reward 3</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-span-4 flex justify-end">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-4 rounded-2xl w-full max-w-xs">
                    <div className="text-sm">Refer & Earn</div>
                    <div className="text-xs mt-2">Invite friends and earn exclusive rewards.</div>
                    <button onClick={() => navigate("/refer")} className="mt-4 bg-white text-purple-600 px-3 py-2 rounded-lg">Refer Now →</button>
                  </div>
                </div>
              </div>
            </section>

            {/* STATS */}
            <section id="stats" className="grid grid-cols-2 gap-2">
              <div className="col-span-10 grid grid-cols-4 gap-4">
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="col-span-1 bg-white rounded-2xl p-5 shadow-sm">
                  <div className="text-xs text-slate-400">Total Active Students</div>
                  <div className="text-2xl font-bold text-violet-600 mt-2">30</div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="col-span-1 bg-white rounded-2xl p-5 shadow-sm">
                  <div className="text-xs text-slate-400">Tutor CSAT Score</div>
                  <div className="text-2xl font-bold text-violet-600 mt-2">80%</div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="col-span-1 bg-white rounded-2xl p-5 shadow-sm">
                  <div className="text-xs text-slate-400">Assignment Completion</div>
                  <div className="text-2xl font-bold text-violet-600 mt-2">15%</div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="col-span-1 bg-white rounded-2xl p-5 shadow-sm">
                  <div className="text-xs text-slate-400">Total Active Students</div>
                  <div className="text-2xl font-bold text-violet-600 mt-2">30</div>
                </motion.div>
              </div>
              <div className="col-span-9 grid grid-cols-3 gap-4">
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="col-span-1 bg-white rounded-2xl p-5 shadow-sm">
                  <div className="text-xs text-slate-400">Tutor's Available Courses</div>
                  <div className="text-2xl font-bold text-pink-500 mt-2">30</div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="col-span-1 bg-white rounded-2xl p-5 shadow-sm">
                  <div className="text-xs text-slate-400">Tutor CLAT Score</div>
                  <div className="text-2xl font-bold text-pink-500 mt-2">80%</div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="col-span-1 bg-white rounded-2xl p-5 shadow-sm">
                  <div className="text-xs text-slate-400">Class Test Given</div>
                  <div className="text-2xl font-bold text-pink-500 mt-2">15%</div>
                </motion.div>
              </div>
              
            </section>

            {/* UPCOMING LESSONS */}
            <section id="students" className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Upcoming Lessons</h3>
                <div className="flex items-center gap-3">
                  <button onClick={() => navigate("/students")} className="text-sm text-purple-600">View All</button>
                </div>
              </div>

              <div className="max-h-64 overflow-y-auto">
                <table className="w-full text-sm table-auto">
                  <thead className="text-slate-400 text-left">
                    <tr>
                      <th>Date</th><th>Time</th><th>Course</th><th>Student Name</th>
                    </tr>
                  </thead>
                  <tbody>
                    {upcoming.map((r, i) => (
                      <tr key={i} className={i % 2 ? "bg-slate-50" : ""}>
                        <td className="py-2">{r.date}</td>
                        <td>{r.time}</td>
                        <td>{r.course}</td>
                        <td>{r.student}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* PERFORMANCE + PAYMENT */}
            <section id="payment" className="grid grid-cols-12 gap-6">
              {/* Overall Course Performance */}
              <div className="col-span-7 bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-slate-400">Overall Course Performance</div>
                    <div className="text-3xl font-bold text-yellow-500 mt-2">7.6/10</div>
                  </div>

                  {/* Proper circular progress ring */}
                  <div className="relative w-28 h-28">
                    <svg className="transform -rotate-90" viewBox="0 0 100 100">
                      {/* Background circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="#f3f4f6"
                        strokeWidth="10"
                        fill="none"
                      />
                      {/* Progress circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="#f59e0b"
                        strokeWidth="10"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 45}
                        strokeDashoffset={2 * Math.PI * 45 * (1 - 0.76)} // 76% progress for 7.6/10
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-yellow-500">
                      7.6
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    onClick={() => navigate("/payment")}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
                  >
                    Go to Payments
                  </button>
                </div>
              </div>

              {/* Right side cards */}
              <div className="col-span-5 grid grid-rows-3 gap-4">
                {/* Student Performance */}
                <div className="bg-white rounded-2xl p-6 shadow-sm flex items-center justify-between">
                  <div>
                    <div className="text-sm text-slate-400">Overall Student Performance</div>
                    <div className="text-3xl font-bold text-amber-600 mt-2">6.6/10</div>
                  </div>

                  <div className="relative w-24 h-24">
                    <svg className="transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="#f3f4f6"
                        strokeWidth="10"
                        fill="none"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        stroke="#f59e0b"
                        strokeWidth="10"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 45}
                        strokeDashoffset={2 * Math.PI * 45 * (1 - 0.66)} // 66% progress
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-lg font-bold text-amber-600">
                      6.6
                    </div>
                  </div>
                </div>

                {/* Feedback Pending */}
                <div className="bg-white rounded-2xl p-6 shadow-sm flex items-center justify-between">
                  <div>
                    <div className="text-sm text-slate-400">Feedback Pending</div>
                    <div className="text-2xl font-semibold text-rose-500 mt-2">12</div>
                  </div>
                  <button
                    onClick={() => navigate("/settings")}
                    className="bg-purple-600 text-white px-3 py-2 rounded-lg"
                  >
                    Give Feedback →
                  </button>
                </div>

                {/* Payment Summary */}
                <div className="bg-white rounded-2xl p-6 shadow-sm flex items-center justify-between">
                  <div>
                    <div className="text-sm text-slate-400">Payment Summary</div>
                    <div className="text-2xl font-semibold text-violet-600 mt-2">₹12,400</div>
                  </div>
                  <button
                    onClick={() => navigate("/payment")}
                    className="bg-slate-100 px-3 py-2 rounded-lg"
                  >
                    View
                  </button>
                </div>
              </div>
            </section>

          </main>
        </div>
      </div>
    </div>
  );
}
