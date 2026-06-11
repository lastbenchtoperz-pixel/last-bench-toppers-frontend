import { useState } from "react";
import { getSummary } from "../services/aiService";

function AIStudyAssistant() {
  const [subject, setSubject] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!subject.trim()) {
      alert("Enter Subject");
      return;
    }

    try {
      setLoading(true);
      setSummary("");

      const res = await getSummary(subject);

      setSummary(res.data.summary);

    } catch (error) {

      console.log(error);

      alert("No Notes Found For This Subject");

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">

      {/* Header */}
      <div className="max-w-5xl mx-auto mb-10">

        <h1 className="text-5xl font-bold mb-3">
          🤖 AI Study Assistant
        </h1>

        <p className="text-gray-400">
          Ask for summaries of your uploaded notes instantly.
        </p>

      </div>

      {/* Chat Container */}
      <div className="max-w-5xl mx-auto">

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 min-h-[500px]">

          {/* User Chat Bubble */}
          {subject && (
            <div className="flex justify-end mb-6">

              <div className="bg-blue-600 px-5 py-3 rounded-2xl max-w-md">
                Give me summary of {subject}
              </div>

            </div>
          )}

          {/* Loading Bubble */}
          {loading && (
            <div className="flex justify-start mb-6">

              <div className="bg-slate-800 px-5 py-3 rounded-2xl animate-pulse">
                🤖 Generating Summary...
              </div>

            </div>
          )}

          {/* AI Response Bubble */}
          {summary && (
            <div className="flex justify-start">

              <div className="bg-purple-700 px-5 py-4 rounded-2xl max-w-4xl">

                <div className="font-bold mb-3">
                  🤖 AI Response
                </div>

                <div className="text-gray-100 whitespace-pre-wrap">
                  {summary}
                </div>

              </div>

            </div>
          )}

          {/* Empty State */}
          {!summary && !loading && (
            <div className="flex items-center justify-center h-80">

              <div className="text-center">

                <div className="text-7xl mb-4">
                  🤖
                </div>

                <h2 className="text-2xl font-bold mb-2">
                  Ask Anything
                </h2>

                <p className="text-gray-400">
                  Example: DBMS, JAVA, OS, CN
                </p>

              </div>

            </div>
          )}

        </div>

        {/* Input Area */}
        <div className="mt-6 flex gap-4">

          <input
            type="text"
            placeholder="Enter Subject..."
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="flex-1 p-4 rounded-xl bg-slate-900 border border-slate-800 focus:border-purple-500 focus:outline-none"
          />

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 px-8 rounded-xl font-semibold"
          >
            Ask AI
          </button>

        </div>

      </div>

    </div>
  );
}

export default AIStudyAssistant;