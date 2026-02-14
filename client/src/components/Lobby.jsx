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
    socket.emit("joinContest", id);
    socket.on("contestData", setContest);

    socket.on("contestStarted", (updated) => {
      setContest(updated);
      if (user._id !== updated.organizer._id) {
        nav(`/contest/${id}/questions`);
      }
    });

    return () => {
      socket.off("contestData");
      socket.off("contestStarted");
    };
  }, [id, nav, user]);

  if (!contest || !user)
    return <div className="h-screen flex items-center justify-center">Loading...</div>;

  const isOrganizer = contest.organizer._id === user._id;

  const startContest = () => socket.emit("startContest", contest._id);

  const approveParticipant = async (pid) => {
    const res = await api.post(`/contest/${contest._id}/approve`, { participantId: pid });
    setContest(res.data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-black text-white p-8">
      <div className="max-w-4xl mx-auto bg-white/10 rounded-2xl shadow-xl p-6">
        <h2 className="text-3xl font-bold mb-2">{contest.title}</h2>
        <p className="text-sm">Join Code: <span className="font-mono">{contest.joinCode}</span></p>
        <p className="mb-6">Status: <b>{contest.status}</b></p>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Participants</h3>
            <ul className="space-y-2">
              {contest.participants.map(p => (
                <li key={p._id} className="bg-white/10 p-2 rounded">{p.name}</li>
              ))}
            </ul>
          </div>

          {isOrganizer && contest.joinRequests.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2">Join Requests</h3>
              <ul className="space-y-2">
                {contest.joinRequests.map(req => (
                  <li key={req._id} className="flex justify-between bg-white/10 p-2 rounded">
                    {req.name}
                    <button
                      onClick={() => approveParticipant(req._id)}
                      className="bg-green-500 px-3 py-1 rounded hover:bg-green-600"
                    >
                      Approve
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {isOrganizer && contest.status !== "running" && (
          <div className="flex gap-4 mt-6">
            <button
              onClick={() => nav(`/contest/${id}`)}
              className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
            >
              Add Questions
            </button>
            <button
              onClick={startContest}
              className="bg-green-500 px-4 py-2 rounded hover:bg-green-600"
            >
              Start Contest
            </button>
          </div>
        )}

        {!isOrganizer && contest.status !== "running" && (
          <p className="mt-4 text-yellow-400">Waiting for organizer to start...</p>
        )}
      </div>
    </div>
  );
}