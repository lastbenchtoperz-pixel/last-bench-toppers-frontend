import { useState } from "react";
import axios from "axios";
import { API_URL } from "../config";

function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const search = async (value) => {
    setQuery(value);

    if (!value) {
      setResults([]);
      return;
    }

    try {
      // Fixed: Properly wrapped string within backticks for template literals
      const res = await axios.get(`${API_URL}/api/search?q=${value}`);
      setResults(res.data);
    } catch (error) {
      console.error("Search fetch failed:", error);
    }
  };

  return (
    <div className="relative w-full">
      {/* Search Input Field */}
      <input
        type="text"
        placeholder="Search Notes & PYQs..."
        value={query}
        onChange={(e) => search(e.target.value)}
        className="w-full p-3 rounded-lg bg-slate-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
      />

      {/* Dropdown Floating Results List */}
      {results.length > 0 && (
        <div className="absolute w-full bg-slate-900 mt-2 rounded-lg p-3 border border-slate-800 shadow-2xl z-50 max-h-60 overflow-y-auto">
          {results.map((item) => (
            <div
              key={`${item.type}-${item.id || item._id}`}
              className="p-3 border-b border-slate-800 last:border-none hover:bg-slate-800/50 rounded transition-colors cursor-pointer flex justify-between items-center"
            >
              <div>
                <p className="text-white font-medium">{item.title}</p>
                {item.subject && (
                  <p className="text-xs text-slate-500">{item.subject}</p>
                )}
              </div>

              {/* Dynamic Type Tags */}
              <span className={`text-xs px-2 py-1 rounded font-mono uppercase tracking-wider ${
                item.type === "note" 
                  ? "bg-blue-900/40 text-blue-400 border border-blue-800" 
                  : "bg-green-900/40 text-green-400 border border-green-800"
              }`}>
                {item.type}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SearchBar;