import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import socket from "../socket";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/api";

export default function Lobby() {
  const { id } = useParams();
  const nav = useNavigate();
  const { user } = useAuth();
  const [contest, setContest] = useState(null);

  useEffect(() => {
    // Join contest room
    socket.emit("joinContest", id);

    socket.on("contestData", setContest);

    // When contest starts, redirect all participants to question page
    socket.on("contestStarted", (updatedContest) => {
      setContest(updatedContest);

      // If not organizer, redirect to Questions page
      if (user._id !== updatedContest.organizer._id) {
        nav(`/contest/${id}/questions`);
      }
    });

    return () => {
      socket.off("contestData");
      socket.off("contestStarted");
    };
  }, [id, nav, user]);

  if (!contest || !user) return <p>Loading lobby...</p>;

  const isOrganizer = contest.organizer._id === user._id;

  const startContest = () => {
    socket.emit("startContest", contest._id);
  };

  const approveParticipant = async (participantId) => {
    try {
      const res = await api.post(`/contest/${contest._id}/approve`, { participantId });
      setContest(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to approve participant");
    }
  };

  return (
    <div>
      <h2>Lobby: {contest.title}</h2>
      <p><b>Join Code:</b> {contest.joinCode}</p>
      <p><b>Status:</b> {contest.status}</p>

      <h3>Participants</h3>
      <ul>
        {contest.participants.map(p => (
          <li key={p._id}>{p.name}</li>
        ))}
      </ul>

      {isOrganizer && contest.joinRequests.length > 0 && (
        <>
          <h3>Join Requests</h3>
          <ul>
            {contest.joinRequests.map(req => (
              <li key={req._id}>
                {req.name}{" "}
                <button onClick={() => approveParticipant(req._id)}>Approve</button>
              </li>
            ))}
          </ul>
        </>
      )}

      {isOrganizer && contest.status !== "running" && (
        <div style={{ marginTop: 20 }}>
          <button onClick={() => nav(`/contest/${id}`)}>Add Questions</button>
          <button onClick={startContest} style={{ marginLeft: 10 }}>
            Start Contest
          </button>
        </div>
      )}

      {!isOrganizer && contest.status !== "running" && (
        <p>Waiting for organizer to start the contest...</p>
      )}

      {contest.status === "running" && isOrganizer && (
        <p>Contest started! Participants will be redirected automatically.</p>
      )}
    </div>
  );
}
