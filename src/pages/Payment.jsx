import React from "react";
import Sidebar from "../components/Sidebar";

export default function Payment(){
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6">
        <Sidebar />
        <main className="flex-1">
          <h1 className="text-2xl font-bold mb-4">Payment Summary</h1>
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <p className="text-slate-600">Total earnings: ₹12,400</p>
            <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg">Withdraw</button>
          </div>
        </main>
      </div>
    </div>
  );
}
