import { useEffect, useState } from "react";
import { getNotes } from "../services/noteService";
import { API_URL } from "../config";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await getNotes();
      setNotes(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filteredNotes = notes.filter((note) =>
    note.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.subject?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-5xl font-bold mb-3">
          📚 Study Notes
        </h1>

        <p className="text-gray-400">
          Access all uploaded notes instantly.
        </p>
      </div>

      {/* Search */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search notes by title or subject..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-4 rounded-xl bg-slate-900 border border-slate-800 focus:border-blue-500 focus:outline-none"
        />
      </div>

      {/* Count */}
      <p className="text-gray-400 mb-6">
        Total Results: {filteredNotes.length}
      </p>

      {/* Notes Grid */}
      <div className="grid md:grid-cols-3 gap-6">

        {filteredNotes.map((note) => (

          <div
            key={note.id}
            className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-blue-500 hover:scale-105 transition-all duration-300"
          >

            <div className="mb-4">
              <h2 className="text-2xl font-bold text-white mb-2">
                {note.title}
              </h2>

              <span className="inline-block bg-blue-600 px-3 py-1 rounded-full text-sm">
                {note.subject}
              </span>
            </div>

            <div className="flex gap-3 mt-6">

              <a
                href={`${API_URL}/uploads/${note.filename}`}
                target="_blank"
                rel="noreferrer"
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
              >
                View PDF
              </a>

              <a
                href={`${API_URL}/uploads/${note.filename}`}
                download
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
              >
                Download
              </a>

            </div>

          </div>

        ))}

      </div>

      {/* No Search Results */}
      {filteredNotes.length === 0 && notes.length > 0 && (
        <div className="text-center mt-16 text-gray-400">
          No matching notes found.
        </div>
      )}

      {/* No Notes */}
      {notes.length === 0 && (
        <div className="text-center mt-16 text-gray-400">
          No notes uploaded yet.
        </div>
      )}

    </div>
  );
}

export default Notes;