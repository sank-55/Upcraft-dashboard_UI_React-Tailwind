import React from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import MyStudents from "./pages/MyStudents";
import MyCourses from "./pages/MyCourses";
import CalendarPage from "./pages/CalendarPage";
import Payment from "./pages/Payment";
import ReferEarn from "./pages/ReferEarn";
import Settings from "./pages/Settings";


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      {/* <Route path="/dashboard" element={<UpkraftDashboard />} /> */}
      <Route path="/students" element={<MyStudents />} />
      <Route path="/courses" element={<MyCourses />} />
      <Route path="/calendar" element={<CalendarPage />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/refer" element={<ReferEarn />} />
      <Route path="/settings" element={<Settings />} />
      {/* fallback */}
      <Route path="*" element={<Landing />} />
    </Routes>
  );
}
