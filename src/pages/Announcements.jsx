import { useEffect, useState } from "react";
import axios from "axios";
import { API_URL } from "../config";

function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${API_URL}/api/announcements`
      );

      setAnnouncements(response.data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex justify-center items-center">
        <h1 className="text-white text-2xl">
          Loading Announcements...
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">

      {/* Header */}
      <div className="max-w-5xl mx-auto mb-10">

        <h1 className="text-5xl font-bold mb-3">
          📢 Announcements
        </h1>

        <p className="text-gray-400">
          Stay updated with the latest notices and updates.
        </p>

      </div>

      {/* Empty State */}
      {announcements.length === 0 ? (

        <div className="text-center mt-20">

          <h2 className="text-3xl mb-4">
            No Announcements Yet
          </h2>

          <p className="text-gray-400">
            Check back later for updates.
          </p>

        </div>

      ) : (

        <div className="max-w-5xl mx-auto space-y-6">

          {announcements.map((announcement) => (

            <div
              key={announcement.id}
              className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-purple-500 transition-all duration-300"
            >

              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-2xl font-bold mb-3">
                    {announcement.title}
                  </h2>

                  <p className="text-gray-300 leading-relaxed">
                    {announcement.description}
                  </p>

                </div>

                <div className="text-3xl">
                  📢
                </div>

              </div>

              <div className="mt-6 pt-4 border-t border-slate-800">

                <p className="text-sm text-gray-500">

                  Posted on{" "}
                  {new Date(
                    announcement.created_at
                  ).toLocaleDateString()}

                  {" • "}

                  {new Date(
                    announcement.created_at
                  ).toLocaleTimeString()}

                </p>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Announcements;