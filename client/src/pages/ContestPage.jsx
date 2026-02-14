import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/api";
import { useAuth } from "../context/AuthContext.jsx";

export default function ContestPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [contest, setContest] = useState(null);

  const [q, setQ] = useState({
    question: "",
    options: ["", "", "", ""],
    correct: ""
  });

  useEffect(() => {
    const fetch = async () => {
      const res = await api.get(`/contest/${id}`);
      setContest(res.data);
    };
    fetch();
  }, [id]);

  useEffect(() => {
    if (contest && contest.organizer._id !== user._id) {
      navigate(`/contest/${id}/lobby`);
    }
  }, [contest, user, id, navigate]);

  const addQuestion = async () => {
    if (!q.question || q.options.some(o => !o) || !q.correct)
      return alert("Fill all fields");

    await api.post(`/contest/${id}/add-question`, q);
    alert("Question added");
    setQ({ question: "", options: ["", "", "", ""], correct: "" });
  };

  if (!contest) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-indigo-900 flex items-center justify-center">
      <div className="bg-white/10 p-8 rounded-xl shadow-xl w-full max-w-md text-white">
        <h2 className="text-2xl font-bold mb-4">Add Question</h2>

        <input
          className="w-full p-2 rounded bg-black/40 border border-white/20 mt-2"
          placeholder="Question"
          value={q.question}
          onChange={(e) => setQ({ ...q, question: e.target.value })}
        />

        {q.options.map((opt, i) => (
          <input
            key={i}
            className="w-full p-2 rounded bg-black/40 border border-white/20 mt-2"
            placeholder={`Option ${i + 1}`}
            value={opt}
            onChange={(e) => {
              const ops = [...q.options];
              ops[i] = e.target.value;
              setQ({ ...q, options: ops });
            }}
          />
        ))}

        <input
          className="w-full p-2 rounded bg-black/40 border border-white/20 mt-2"
          placeholder="Correct Answer"
          value={q.correct}
          onChange={(e) => setQ({ ...q, correct: e.target.value })}
        />

        <button
          onClick={addQuestion}
          className="w-full bg-indigo-500 hover:bg-indigo-600 p-2 rounded mt-4"
        >
          Add Question
        </button>

        <button
          onClick={() => navigate(`/contest/${id}/lobby`)}
          className="w-full bg-gray-500 hover:bg-gray-600 p-2 rounded mt-3"
        >
          Go to Lobby
        </button>
      </div>
    </div>
  );
}