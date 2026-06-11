import { Link } from "react-router-dom";

function Dashboard() {
  const name = localStorage.getItem("name");

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">

      <h1 className="text-5xl font-bold mb-4">
        Welcome, {name}
      </h1>

      <p className="text-gray-400 mb-10">
        Continue your learning journey.
      </p>

      <div className="grid md:grid-cols-3 gap-6">

        <Link
          to="/notes"
          className="bg-slate-900 p-8 rounded-xl border border-slate-800 hover:border-blue-500 transition"
        >
          <h2 className="text-3xl mb-3">📚 Notes</h2>
          <p className="text-gray-400">
            Access all study materials.
          </p>
        </Link>

        <Link
          to="/pyqs"
          className="bg-slate-900 p-8 rounded-xl border border-slate-800 hover:border-green-500 transition"
        >
          <h2 className="text-3xl mb-3">📄 PYQs</h2>
          <p className="text-gray-400">
            Practice previous papers.
          </p>
        </Link>

        <Link
          to="/ai"
          className="bg-slate-900 p-8 rounded-xl border border-slate-800 hover:border-purple-500 transition"
        >
          <h2 className="text-3xl mb-3">🤖 AI Assistant</h2>
          <p className="text-gray-400">
            Get instant summaries.
          </p>
        </Link>

      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-gray-400">
            Notes Available
          </h2>

          <p className="text-4xl font-bold text-blue-500 mt-2">
            100+
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-gray-400">
            PYQs Available
          </h2>

          <p className="text-4xl font-bold text-green-500 mt-2">
            50+
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="text-gray-400">
            AI Available
          </h2>

          <p className="text-4xl font-bold text-purple-500 mt-2">
            24/7
          </p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;