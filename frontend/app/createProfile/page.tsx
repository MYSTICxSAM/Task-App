"use client";

import { useState } from "react";
import Link from "next/link";

export default function CreateProfilePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleRegister = async () => {
    if (!name || !email || !password) {
      setMsg("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("https://task-app-fqtu.onrender.com/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMsg(data.msg || data.error || "Registration failed");
        return;
      }

      setMsg("Profile created successfully!");
    } catch (err) {
      setMsg("Server error");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm bg-white border border-gray-300 rounded-xl p-6 shadow-sm">
        
        <h1 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Create New Profile
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full mb-3 p-3 border border-gray-300 rounded-lg bg-white text-gray-800"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-3 border border-gray-300 rounded-lg bg-white text-gray-800"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-3 border border-gray-300 rounded-lg bg-white text-gray-800"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-black text-white p-3 rounded-lg hover:bg-gray-800 transition"
        >
          Create Profile
        </button>

        {msg && (
          <p className="text-center text-sm mt-3 text-gray-700">
            {msg}
          </p>
        )}

        <div className="text-center mt-4 text-sm text-gray-600">
          <Link href="/" className="underline">
            Go to Home →
          </Link>
        </div>

      </div>
    </div>
  );
}
