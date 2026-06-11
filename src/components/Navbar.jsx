import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";

function Navbar() {
  const token = localStorage.getItem("token");
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <nav className="bg-slate-950 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* Brand Logo and Title */}
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logo}
            alt="Last Bench Toppers Logo"
            className="w-12 h-12 rounded-full border-2 border-blue-500 object-cover group-hover:border-blue-400 transition"
          />
          <span className="text-2xl font-bold text-blue-500 group-hover:text-blue-400 transition">
            Last Bench Toppers
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <Link to="/" className="text-white hover:text-blue-400 transition">
            Home
          </Link>

          <Link to="/dashboard" className="text-white hover:text-blue-400 transition">
            Dashboard
          </Link>

          <Link to="/notes" className="text-white hover:text-blue-400 transition">
            Notes
          </Link>
          
          <Link to="/pyqs" className="text-white hover:text-blue-400 transition">
            PYQs
          </Link>

          <Link to="/announcements" className="text-white hover:text-blue-400 transition">
            Announcements
          </Link>

          {/* Conditional Auth Sections */}
          {token ? (
            <div className="flex items-center gap-6">
              {/* Admin Specific Links */}
              {role === "admin" && (
                <>
                  <Link
                    to="/admin"
                    className="text-yellow-400 hover:text-yellow-300 transition"
                  >
                    Admin Dashboard
                  </Link>
                  <Link
                    to="/admin/upload"
                    className="text-cyan-400 hover:text-cyan-300 transition"
                  >
                    Upload
                  </Link>
                </>
              )}

              {/* Logged In User Info & Logout */}
              <span className="text-green-400 font-semibold">
                {name}
              </span>

              <button
                onClick={handleLogout}
                className="text-red-400 hover:text-red-300 transition cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-6">
              <Link to="/login" className="text-white hover:text-blue-400 transition">
                Login
              </Link>

              <Link to="/register" className="text-white hover:text-blue-400 transition">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;