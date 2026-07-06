import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Complaint from "./pages/Complaint";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import About from "./pages/About";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/complaint" element={<Complaint />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}

export default App;