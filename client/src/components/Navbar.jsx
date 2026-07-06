import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-2xl font-bold">
          Smart Community AI
        </h1>

        <div className="space-x-6">

          <Link to="/">Home</Link>

          <Link to="/complaint">
            Report Issue
          </Link>

          <Link to="/dashboard">
            Dashboard
          </Link>

          <Link to="/about">
            About
          </Link>

        </div>

      </div>
    </nav>
  );
}