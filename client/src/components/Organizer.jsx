export default function Organizer({ socket, contest, user }) {
  if (contest.organizer._id !== user._id) return null;
  if (contest.status === "running") return null;

  const start = () => {
    socket.emit("startContest", contest._id);
  };

  return <button onClick={start}>Start Contest</button>;
}
