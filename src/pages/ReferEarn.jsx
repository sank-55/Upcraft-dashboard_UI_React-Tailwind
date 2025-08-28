import React from "react";
import Sidebar from "../components/Sidebar";

export default function ReferEarn(){
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6">
        <Sidebar />
        <main className="flex-1">
          <h1 className="text-2xl font-bold mb-4">Refer & Earn</h1>
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <div className="text-sm text-slate-500">Share your referral code:</div>
            <div className="mt-3 flex gap-2">
              <input className="border rounded-md px-3 py-2" value="UPKRAFT-ABC123" readOnly />
              <button className="bg-purple-600 text-white px-4 py-2 rounded-md">Copy</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
