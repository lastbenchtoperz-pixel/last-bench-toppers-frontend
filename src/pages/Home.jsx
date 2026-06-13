import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">

      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center text-center min-h-screen px-6">
        <h1 className="text-6xl md:text-8xl font-extrabold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
          LAST BENCH TOPPERS
        </h1>
        <p className="text-lg md:text-xl text-blue-400 font-semibold mb-4">
          Owner & Managed By Anurag Meena Ji
        </p>

        <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mb-8">
          Study Smarter With AI. Access Notes, PYQs, AI Summaries and Announcements in one place.
        </p>

        {/* Hero Buttons Section */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/register"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition"
          >
            Start Learning
          </Link>

          <Link
            to="/notes"
            className="border border-slate-700 hover:bg-slate-900 px-6 py-3 rounded-lg font-semibold transition"
          >
            Explore Notes
          </Link>

          {/* Integrated the AI Assistant button into the proper button group */}
          <Link
            to="/ai"
            className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold transition shadow-lg shadow-purple-900/20"
          >
            Try AI Assistant
          </Link>
        </div>
      </section>

      {/* Interactive AI Preview Feature */}
      <section className="max-w-4xl mx-auto py-12 px-6">
        <h2 className="text-4xl font-bold text-center mb-8">
          AI Study Assistant
        </h2>

        <div className="bg-slate-900 p-8 rounded-xl border border-slate-800 shadow-2xl">
          <p className="text-green-400 font-semibold mb-2">Student:</p>
          <p className="text-white mb-6 bg-slate-950/50 p-3 rounded-lg border border-slate-800 max-w-max">
            Give me DBMS summary
          </p>

          <p className="text-blue-400 font-semibold mb-2">AI:</p>
          {/* FIXED: Changed invalid 'line-leading-relaxed' to 'leading-relaxed' */}
          <p className="text-gray-300 bg-slate-950/50 p-4 rounded-lg border border-slate-800 leading-relaxed">
            Database Management System (DBMS) is software used to store, manage and retrieve data efficiently. 
            Key concepts include ER Models, Relational Models, SQL Queries, Transactions and Concurrency Control.
          </p>
        </div>
      </section>

      {/* Grid Features */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-12">
          Platform Features
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-blue-500 hover:scale-105 transition-all duration-300">
            <h3 className="text-2xl mb-3">📚 Notes</h3>
            <p className="text-gray-400">Access study material instantly.</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-blue-500 hover:scale-105 transition-all duration-300">
            <h3 className="text-2xl mb-3">📄 PYQs</h3>
            <p className="text-gray-400">Previous year papers organized.</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-blue-500 hover:scale-105 transition-all duration-300">
            <h3 className="text-2xl mb-3">🤖 AI Assistant</h3>
            <p className="text-gray-400">Get summaries instantly.</p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-blue-500 hover:scale-105 transition-all duration-300">
            <h3 className="text-2xl mb-3">📢 Updates</h3>
            <p className="text-gray-400">Never miss announcements.</p>
          </div>
        </div>
      </section>

      {/* Statistics counters */}
      <section className="bg-slate-900 py-16 border-y border-slate-800">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-4xl md:text-5xl font-bold text-blue-500">1000+</h3>
            <p className="text-gray-400 mt-2 font-medium">Notes</p>
          </div>
          <div>
            <h3 className="text-4xl md:text-5xl font-bold text-green-500">500+</h3>
            <p className="text-gray-400 mt-2 font-medium">PYQs</p>
          </div>
          <div>
            <h3 className="text-4xl md:text-5xl font-bold text-purple-500">24/7</h3>
            <p className="text-gray-400 mt-2 font-medium">AI Support</p>
          </div>
          <div>
            <h3 className="text-4xl md:text-5xl font-bold text-yellow-500">500+</h3>
            <p className="text-gray-400 mt-2 font-medium">Students</p>
          </div>
        </div>
      </section>

      {/* Call To Action Block */}
      <section className="text-center py-24 px-6">
        <h2 className="text-5xl font-bold mb-6">
          Ready To Become A Topper?
        </h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          Join Last Bench Toppers today and get ahead of the curve.
        </p>
        <Link
          to="/register"
          className="inline-block bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg text-lg font-semibold transition shadow-lg shadow-blue-900/20"
        >
          Join Now
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center">
        <h3 className="text-xl font-bold text-white">
          LAST BENCH TOPERZ
        </h3>

        <p className="text-gray-400 mt-2">
          Owner & Managed By
        </p>

        <p className="text-blue-400 font-semibold text-lg">
          Anurag Meena Ji
        </p>

        <p className="text-gray-500 text-sm mt-4">
          © 2026 LastBench Toperz. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default Home;