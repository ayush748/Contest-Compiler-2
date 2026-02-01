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
    alert("Contest created successfully!");
    navigate(`/contest/${res.data._id}`); // go to Lobby
  } catch (err) {
    alert(err.response?.data?.message || "Failed to create contest");
  } finally {
    setLoading(false);
  }
};


  return (
    <div>
      <h2>Create Contest</h2>
      <input
        placeholder="Contest title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={loading}
      />
      <button onClick={create} disabled={loading}>
        {loading ? "Creating..." : "Create"}
      </button>
    </div>
  );
}
