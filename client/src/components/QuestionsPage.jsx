import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import socket from "../socket";

export default function QuestionsPage() {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);
  const [contestStatus, setContestStatus] = useState("waiting"); // track contest status

  useEffect(() => {
    // 1️⃣ Listen for the first question and subsequent questions
    socket.on("newQuestion", (q) => {
      setQuestion(q);
      setContestStatus("running");
    });

    // 2️⃣ Listen for contest data (in case participant joins late)
    socket.on("contestData", (contest) => {
      setContestStatus(contest.status);
      if (contest.status === "running" && contest.questions.length > 0) {
        setQuestion(contest.questions[0]); // show first question immediately
      }
    });

    // Join the contest room
    socket.emit("joinContest", id);

    return () => {
      socket.off("newQuestion");
      socket.off("contestData");
    };
  }, [id]);

  if (contestStatus === "waiting") return <p>Waiting for organizer to start the contest...</p>;
  if (!question) return <p>Loading question...</p>;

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
