
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import Dashboard from "@/pages/Dashboard.jsx";
import Students from "@/pages/Students.jsx";
import Trainings from "@/pages/Trainings.jsx";
import Mentors from "@/pages/Mentors.jsx";
import Attendance from "@/pages/Attendance.jsx";
import Projects from "@/pages/Projects.jsx";
import Layout from "@/components/Layout";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/trainings" element={<Trainings />} />
          <Route path="/mentors" element={<Mentors />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </Layout>
      <Toaster />
    </Router>
  );
}

export default App;
