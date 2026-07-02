import "./App.css";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Notes from "./pages/Notes";
import Calendar from "./pages/Calendar";
import Mood from "./pages/Mood";
import Settings from "./pages/Settings";

function App() {
  return (
    <div className="app">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/mood" element={<Mood />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>

      </div>
    </div>
  );
}

export default App;