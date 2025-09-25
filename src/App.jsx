import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Start from "./pages/Start";
import Login from "./pages/Login";     // keep for now if you want a separate login page
import Register from "./pages/Register";
import Tasks from "./pages/Tasks";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Start />} />      {/* 👈 new start page */}
        <Route path="/login" element={<Login />} /> {/* optional: legacy login */}
        <Route path="/register" element={<Register />} />
        <Route path="/tasks" element={<Tasks />} />
      </Routes>
    </Router>
  );
}
