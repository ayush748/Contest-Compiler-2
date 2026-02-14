import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Home() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-indigo-900 flex items-center justify-center">
      <div className="bg-white/10 p-8 rounded-xl shadow-xl w-full max-w-md text-white text-center">
        <h1 className="text-3xl font-bold mb-6">Contest Platform</h1>

        {user ? (
          <>
            <p className="mb-4">Welcome {user.name}</p>
            <button
              onClick={logout}
              className="w-full bg-red-500 hover:bg-red-600 p-2 rounded mt-2"
            >
              Logout
            </button>

            <Link
              to="/create"
              className="block w-full bg-indigo-500 hover:bg-indigo-600 p-2 rounded mt-4"
            >
              Create Contest
            </Link>

            <Link
              to="/join"
              className="block w-full bg-indigo-500 hover:bg-indigo-600 p-2 rounded mt-3"
            >
              Join Contest
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="block w-full bg-indigo-500 hover:bg-indigo-600 p-2 rounded mt-3"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="block w-full bg-indigo-500 hover:bg-indigo-600 p-2 rounded mt-3"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </div>
  );
}