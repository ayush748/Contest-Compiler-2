import Contest from "./models/Contest.js";
import { Server } from "socket.io";

export default function initSocket(server) {
  const io = new Server(server, { cors: { origin: "*" } });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // JOIN LOBBY
    // JOIN LOBBY
    socket.on("joinContest", async (contestId) => {
      socket.join(contestId);

      const contest = await Contest.findById(contestId)
        .populate("organizer", "name")
        .populate("participants", "name")
        .populate("joinRequests", "name");

      const safeContest = contest.toObject();
      // Remove this line! Otherwise questions are cleared:
      // if (safeContest.status !== "running") safeContest.questions = [];

      io.to(contestId).emit("contestData", safeContest);

      // If contest is already running, send the first question to this participant
      if (contest.status === "running" && contest.questions.length > 0) {
        socket.emit("newQuestion", contest.questions[0]); // emit only to this socket
      }
    });




    // START CONTEST
    socket.on("startContest", async (contestId) => {
    const contest = await Contest.findById(contestId)
      .populate("organizer", "name")
      .populate("participants", "name");

    contest.status = "running";
    await contest.save();

    io.to(contestId).emit("contestStarted", contest);

    // Emit first question immediately to participants
    if (contest.questions.length > 0) {
      io.to(contestId).emit("newQuestion", contest.questions[0]);
    }
  });


    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
}
