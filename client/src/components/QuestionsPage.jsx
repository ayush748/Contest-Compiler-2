import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import socket from "../socket";

export default function QuestionsPage() {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);
  const [selected, setSelected] = useState("");

  useEffect(() => {
    socket.on("newQuestion", setQuestion);
    socket.emit("joinContest", id);
    return () => socket.off("newQuestion");
  }, [id]);

  if (!question)
    return <div className="h-screen flex items-center justify-center">Waiting for question...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-indigo-900 text-white flex justify-center items-center">
      <div className="bg-white/10 p-8 rounded-2xl w-full max-w-xl shadow-xl">
        <h2 className="text-2xl font-bold mb-6">{question.question}</h2>

        <div className="grid grid-cols-2 gap-4">
          {question.options.map(opt => (
            <button
              key={opt}
              onClick={() => {
                setSelected(opt);
                socket.emit("submitAnswer", { contestId: id, ans: opt });
              }}
              className={`p-3 rounded ${
                selected === opt ? "bg-green-500" : "bg-white/20 hover:bg-white/30"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}