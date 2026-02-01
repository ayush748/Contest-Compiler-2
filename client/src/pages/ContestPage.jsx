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

  // Fetch contest data
  useEffect(() => {
    const fetchContest = async () => {
      try {
        const res = await api.get(`/contest/${id}`);
        setContest(res.data);
      } catch (err) {
        alert(err.response?.data?.message || "Failed to fetch contest");
      }
    };
    fetchContest();
  }, [id]);

  // Redirect non-organizer participants to lobby
  useEffect(() => {
    if (contest && contest.organizer._id !== user._id) {
      navigate(`/contest/${id}/lobby`);
    }
  }, [contest, user, id, navigate]);

  const addQuestion = async () => {
    if (!q.question || q.options.some(opt => !opt) || !q.correct) {
      alert("All fields are required");
      return;
    }
    try {
      await api.post(`/contest/${id}/add-question`, q);
      alert("Question added");
      setQ({ question: "", options: ["", "", "", ""], correct: "" });
    } catch {
      alert("Failed to add question");
    }
  };

  if (!contest) return <p>Loading contest...</p>;

  return (
    <div>
      <h2>Add Question</h2>

      <input
        placeholder="Question"
        value={q.question}
        onChange={e => setQ({ ...q, question: e.target.value })}
      />

      {q.options.map((opt, i) => (
        <input
          key={i}
          placeholder={`Option ${i + 1}`}
          value={opt}
          onChange={e => {
            const ops = [...q.options];
            ops[i] = e.target.value;
            setQ({ ...q, options: ops });
          }}
        />
      ))}

      <input
        placeholder="Correct Answer"
        value={q.correct}
        onChange={e => setQ({ ...q, correct: e.target.value })}
      />

      <button onClick={addQuestion}>Add Question</button>
      <button onClick={() => navigate(`/contest/${id}/lobby`)} style={{ marginTop: 10 }}>
        Go to Lobby
      </button>
    </div>
  );
}
