import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateContest from "./pages/CreateContest";
import ContestPage from "./pages/ContestPage";
// import Lobby from "./pages/Lobby";
// import QuestionsPage from "./pages/QuestionsPage";
import JoinContest from "./pages/JoinContest";
import Lobby from "./components/Lobby.jsx";
import QuestionsPage from "./components/QuestionsPage.jsx";
// import JoinContest from "./components/JoinContest.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/create" element={<CreateContest />} />
      <Route path="/join" element={<JoinContest />} />
      <Route path="/contest/:id" element={<ContestPage />} /> {/* Add Question page (Organizer only) */}
      <Route path="/contest/:id/lobby" element={<Lobby />} /> {/* Lobby page */}
      <Route path="/contest/:id/questions" element={<QuestionsPage />} /> {/* Participants view */}
    </Routes>
  );
}
