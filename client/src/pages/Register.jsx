import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Register() {
  const [form, setForm] = useState({});
  const nav = useNavigate();

  const submit = async () => {
    try {
      await api.post("/auth/register", form);
      nav("/login");
    } catch (err) {
      alert(err.response?.data || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-indigo-900 flex items-center justify-center">
      <div className="bg-white/10 p-8 rounded-xl shadow-xl w-full max-w-md text-white">
        <h2 className="text-3xl font-bold mb-6 text-center">Register</h2>

        <input
          placeholder="Name"
          className="w-full p-2 rounded bg-black/40 border border-white/20 mt-3"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          className="w-full p-2 rounded bg-black/40 border border-white/20 mt-3"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 rounded bg-black/40 border border-white/20 mt-3"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button
          onClick={submit}
          className="w-full bg-indigo-500 hover:bg-indigo-600 p-2 rounded mt-5"
        >
          Register
        </button>
      </div>
    </div>
  );
}