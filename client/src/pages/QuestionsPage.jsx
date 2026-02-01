import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import socket from "../socket";

export default function QuestionsPage() {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);

  useEffect(() => {
    socket.on("newQuestion", setQuestion);

    return () => socket.off("newQuestion");
  }, []);

  if (!question) return <p>Waiting for question...</p>;

  return (
    <div>
      <h2>{question.question}</h2>
      {question.options.map((opt) => (
        <button
          key={opt}
          onClick={() =>
            socket.emit("submitAnswer", { contestId: id, ans: opt })
          }
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
