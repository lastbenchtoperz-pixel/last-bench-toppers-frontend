import { useEffect, useState } from "react";
import { getPyqs } from "../services/pyqService";
import { API_URL } from "../config";

function PYQs() {
  const [pyqs, setPyqs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchPyqs();
  }, []);

  const fetchPyqs = async () => {
    try {
      const res = await getPyqs();
      setPyqs(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredPyqs = pyqs.filter(
    (pyq) =>
      pyq.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pyq.subject?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold mb-3">
          📄 Previous Year Question Papers
        </h1>

        <p className="text-gray-400">
          Practice with previous year exams and improve performance.
        </p>
      </div>

      {/* Search */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search PYQs by title or subject..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-4 rounded-xl bg-slate-900 border border-slate-800 focus:border-green-500 focus:outline-none"
        />
      </div>

      {/* Results Count */}
      <p className="text-gray-400 mb-6">
        Total Results: {filteredPyqs.length}
      </p>

      {/* PYQ Grid */}
      <div className="grid md:grid-cols-3 gap-6">

        {filteredPyqs.map((pyq) => (

          <div
            key={pyq.id}
            className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-green-500 hover:scale-105 transition-all duration-300"
          >

            <div className="mb-4">

              <h2 className="text-2xl font-bold mb-2">
                {pyq.title}
              </h2>

              <span className="inline-block bg-green-600 px-3 py-1 rounded-full text-sm">
                {pyq.subject}
              </span>

            </div>

            <div className="flex gap-3 mt-6">

              <a
                href={`${API_URL}/uploads/${pyq.filename}`}
                target="_blank"
                rel="noreferrer"
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
              >
                View PDF
              </a>

              <a
                href={`${API_URL}/uploads/${pyq.filename}`}
                download
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
              >
                Download
              </a>

            </div>

          </div>

        ))}

      </div>

      {/* No Results */}
      {filteredPyqs.length === 0 && pyqs.length > 0 && (
        <div className="text-center mt-16 text-gray-400">
          No matching PYQs found.
        </div>
      )}

      {/* No PYQs */}
      {pyqs.length === 0 && (
        <div className="text-center mt-16 text-gray-400">
          No PYQs uploaded yet.
        </div>
      )}

    </div>
  );
}

export default PYQs;