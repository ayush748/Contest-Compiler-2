import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function JoinContest() {
  const [joinCode, setJoinCode] = useState("");
  const navigate = useNavigate();

  const join = async () => {
  if (!joinCode.trim()) {
    alert("Please enter join code");
    return;
  }

  try {
    const res = await api.post("/contest/request-join", { joinCode });

    alert("Request sent. Waiting for organizer approval.");
    navigate(`/contest/${res.data.contestId || res.data._id}`); // go to Lobby
  } catch (err) {
    const data = err.response?.data;

    if (data?.message === "Already joined or requested") {
      alert("You already requested. Redirecting to lobby...");
      navigate(`/contest/${data.contestId || data._id}`);
    } else {
      alert(data?.message || "Failed to join contest");
    }
  }
};



  return (
    <div>
      <h2>Join Contest</h2>
      <input
        placeholder="Enter join code"
        value={joinCode}
        onChange={(e) => setJoinCode(e.target.value)}
      />
      <button onClick={join}>Join</button>
    </div>
  );
}
