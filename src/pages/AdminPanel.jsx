import { useState } from "react";
import axios from "axios";
import { API_URL } from "../config";
function AdminPanel() {
  // --- State Hooks ---
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [activeTab, setActiveTab] = useState("notes");

  // --- Helper Form Reset Function ---
  const resetForm = () => {
    setTitle("");
    setSubject("");
    setDescription("");
    setFile(null);
    
    // Manually reset the file input native DOM element
    const fileInput = document.getElementById("file-input");
    if (fileInput) fileInput.value = "";
  };

  // --- Submit API Handlers ---
  const uploadNote = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file first");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("subject", subject);
    formData.append("pdf", file);

    try {
      const res = await axios.post(
        `${API_URL}/api/notes/upload`,
        formData
      );
      alert(res.data.message);
      resetForm();
    } catch (err) {
      console.error(err);
      alert("Upload Failed");
    }
  };

  const uploadPyq = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a file first");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("subject", subject);
    formData.append("pdf", file);

    try {
      const res = await axios.post(
       `${API_URL}/api/pyqs/upload`,
        formData
      );
      alert(res.data.message);
      resetForm();
    } catch (err) {
      console.error(err);
      alert("Upload Failed");
    }
  };

  const createAnnouncement = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
       `${API_URL}/api/announcements`, 
        {
          title,
          description,
        }
      );
      alert(res.data.message);
      resetForm();
    } catch (err) {
      console.error(err);
      alert("Failed to create announcement");
    }
  };

  // --- Form Router Matcher ---
  const handleFormSubmit = (e) => {
    if (activeTab === "notes") return uploadNote(e);
    if (activeTab === "pyqs") return uploadPyq(e);
    if (activeTab === "announcements") return createAnnouncement(e);
  };

  // --- View Render ---
  return (
    <div className="min-h-screen bg-slate-950 p-10">
      <div className="mb-10">
        <h1 className="text-5xl font-bold text-white mb-3">
          ⚙️ Admin Control Center
        </h1>
        <p className="text-gray-400">
          Upload Notes, PYQs and publish announcements.
        </p>
      </div>

      {/* Tab Navigation Menu */}
      <div className="flex flex-wrap gap-4 mb-8">
        <button
          type="button"
          onClick={() => { setActiveTab("notes"); resetForm(); }}
          className={`px-4 py-2 rounded text-white font-medium transition-colors cursor-pointer ${
            activeTab === "notes" ? "bg-blue-600" : "bg-slate-800 hover:bg-slate-700"
          }`}
        >
          Notes
        </button>

        <button
          type="button"
          onClick={() => { setActiveTab("pyqs"); resetForm(); }}
          className={`px-4 py-2 rounded text-white font-medium transition-colors cursor-pointer ${
            activeTab === "pyqs" ? "bg-green-600" : "bg-slate-800 hover:bg-slate-700"
          }`}
        >
          PYQs
        </button>

        <button
          type="button"
          onClick={() => { setActiveTab("announcements"); resetForm(); }}
          className={`px-4 py-2 rounded text-white font-medium transition-colors cursor-pointer ${
            activeTab === "announcements" ? "bg-purple-600" : "bg-slate-800 hover:bg-slate-700"
          }`}
        >
          Announcements
        </button>
      </div>

      {/* Upload Form Setup */}
      <form
        onSubmit={handleFormSubmit}
        className="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-2xl shadow-xl"
      >
        <div>
          {/* Universal Title Field */}
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 mb-4 rounded bg-slate-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-slate-700 transition"
            required
          />

          {/* Notes & PYQs Document Fields */}
          {activeTab !== "announcements" && (
            <>
              <input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full p-3 mb-4 rounded bg-slate-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-slate-700 transition"
                required
              />

              <input
                id="file-input"
                type="file"
                accept=".pdf"
                onChange={(e) => setFile(e.target.files[0])}
                className="w-full mb-6 text-white text-sm file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-slate-800 file:text-white hover:file:bg-slate-700 file:cursor-pointer transition"
                required
              />
            </>
          )}

          {/* Announcement Content Field */}
          {activeTab === "announcements" && (
            <textarea
              placeholder="Announcement Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 mb-4 rounded bg-slate-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-slate-700 transition"
              rows="5"
              required
            />
          )}

          {/* Dynamic Interactive Button */}
          <button
            type="submit"
            className={`px-6 py-3 rounded-lg text-white font-semibold transition-colors cursor-pointer w-full sm:w-auto ${
              activeTab === "notes"
                ? "bg-blue-600 hover:bg-blue-700"
                : activeTab === "pyqs"
                ? "bg-green-600 hover:bg-green-700"
                : "bg-purple-600 hover:bg-purple-700"
            }`}
          >
            {activeTab === "notes" && "Upload Note"}
            {activeTab === "pyqs" && "Upload PYQ"}
            {activeTab === "announcements" && "Publish Announcement"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AdminPanel;