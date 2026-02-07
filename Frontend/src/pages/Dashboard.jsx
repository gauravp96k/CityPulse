import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Dashboard() {
  const [complaints, setComplaints] = useState([]);
  const navigate = useNavigate();

  const fetchComplaints = async () => {
    const res = await api.get("/complaints");
    setComplaints(res.data);
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  /* ✅ single vote per session */
  const handleVote = async (id) => {
    if (localStorage.getItem(`voted-${id}`)) return;

    await api.put(`/complaints/vote/${id}`);
    localStorage.setItem(`voted-${id}`, "true");

    fetchComplaints();
  };

  /* ✅ only admin style actions (simple protection) */
  const handleStatus = async (id, status) => {
    await api.put(`/complaints/status/${id}`, { status });
    fetchComplaints();
  };

  /* ✅ delete */
  const handleDelete = async (id) => {
    await api.delete(`/complaints/${id}`);
    fetchComplaints();
  };

  const statusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-400";
      case "assigned":
        return "bg-blue-500";
      case "resolved":
        return "bg-green-500";
      default:
        return "bg-gray-400";
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-8">City Issues Dashboard</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {complaints.map((c) => (
          <div
            key={c._id}
            onClick={() => navigate(`/issue/${c._id}`)}
            className="bg-white rounded-3xl shadow-xl overflow-hidden cursor-pointer hover:shadow-2xl transition"
          >
            {c.image && (
              <img
                src={c.image}
                alt=""
                className="h-44 w-full object-cover"
              />
            )}

            <div className="p-5 space-y-3">
              <h3 className="font-bold text-lg">{c.title}</h3>

              <p className="text-sm text-gray-600 line-clamp-2">
                {c.description}
              </p>

              <p className="text-xs text-gray-500">
                📍 {c.locationName || "Unknown"}
              </p>

              <span
                className={`text-white text-xs px-3 py-1 rounded-full ${statusColor(
                  c.status
                )}`}
              >
                {c.status}
              </span>

              <div
                className="flex gap-2 mt-3"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => handleVote(c._id)}
                  className="bg-gray-200 px-3 py-1 rounded"
                >
                  👍 {c.votes}
                </button>

                <button
                  onClick={() => handleStatus(c._id, "resolved")}
                  className="bg-green-600 text-white px-3 py-1 rounded"
                >
                  Resolve
                </button>

                <button
                  onClick={() => handleDelete(c._id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
