import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStats } from "../services/dashboardService";
import SearchBar from "../components/SearchBar";

function AdminDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await getStats();
      setStats(res.data);
    } catch (error) {
      console.error("Failed to fetch dashboard stats:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 p-10">
      
      {/* Page Header */}
      <h1 className="text-4xl text-white font-bold mb-8">
        Admin Dashboard
      </h1>

      {/* Global Search Feature */}
      <div className="mb-8">
        <SearchBar />
      </div>

      {/* Grid Stats Counters */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {/* Card 1: Users */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-lg">
          <h2 className="text-gray-400 font-medium">Total Users</h2>
          <p className="text-4xl text-white font-bold mt-2">
            {stats.totalUsers || 0}
          </p>
        </div>

        {/* Card 2: Notes */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-lg">
          <h2 className="text-gray-400 font-medium">Total Notes</h2>
          <p className="text-4xl text-white font-bold mt-2">
            {stats.totalNotes || 0}
          </p>
        </div>

        {/* Card 3: PYQs */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-lg">
          <h2 className="text-gray-400 font-medium">Total PYQs</h2>
          <p className="text-4xl text-white font-bold mt-2">
            {stats.totalPyqs || 0}
          </p>
        </div>
      </div>

      {/* Fast Action Controls Section */}
      <div className="mt-8 pt-6 border-t border-slate-800">
        <Link
          to="/admin/upload"
          className="inline-block bg-blue-600 hover:bg-blue-700 active:bg-blue-800 px-6 py-3 rounded-lg text-white font-semibold transition-colors shadow-lg shadow-blue-900/20 cursor-pointer"
        >
          Go To Upload Panel
        </Link>
      </div>

    </div>
  );
}

export default AdminDashboard;