import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function CreateContest() {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const create = async () => {
    if (!title.trim()) return alert("Title required");
    try {
      setLoading(true);
      const res = await api.post("/contest/create", { title });
      navigate(`/contest/${res.data._id}`);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create contest");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-indigo-900 flex items-center justify-center">
      <div className="bg-white/10 p-8 rounded-xl shadow-xl w-full max-w-md text-white">
        <h2 className="text-3xl font-bold mb-6 text-center">Create Contest</h2>

        <input
          placeholder="Contest title"
          className="w-full p-2 rounded bg-black/40 border border-white/20 mt-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          onClick={create}
          disabled={loading}
          className="w-full bg-indigo-500 hover:bg-indigo-600 p-2 rounded mt-5"
        >
          {loading ? "Creating..." : "Create"}
        </button>
      </div>
    </div>
  );
}