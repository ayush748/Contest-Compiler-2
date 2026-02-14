import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function JoinContest() {
  const [joinCode, setJoinCode] = useState("");
  const navigate = useNavigate();

  const join = async () => {
    if (!joinCode.trim()) return alert("Enter join code");
    try {
      const res = await api.post("/contest/request-join", { joinCode });
      navigate(`/contest/${res.data.contestId || res.data._id}`);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to join contest");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-indigo-900 flex items-center justify-center">
      <div className="bg-white/10 p-8 rounded-xl shadow-xl w-full max-w-md text-white">
        <h2 className="text-3xl font-bold mb-6 text-center">Join Contest</h2>

        <input
          placeholder="Enter join code"
          className="w-full p-2 rounded bg-black/40 border border-white/20 mt-3"
          value={joinCode}
          onChange={(e) => setJoinCode(e.target.value)}
        />

        <button
          onClick={join}
          className="w-full bg-indigo-500 hover:bg-indigo-600 p-2 rounded mt-5"
        >
          Join
        </button>
      </div>
    </div>
  );
}