"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      setMsg("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("https://task-app-fqtu.onrender.com/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMsg(data.msg || data.error || "Login failed");
        return;
      }

      // Save token
      localStorage.setItem("token", data.token);

      setMsg("Login successful!");

      // Redirect to tasks page
      router.push("/tasks");

    } catch (err) {
      setMsg("Server error");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm bg-white border border-gray-300 rounded-xl p-6 shadow-sm">
        <h1 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Login
        </h1>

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
          onClick={handleLogin}
          className="w-full bg-black text-white p-3 rounded-lg hover:bg-gray-800 transition"
        >
          Login
        </button>

        {msg && (
          <p className="text-center text-sm mt-3 text-gray-700">
            {msg}
          </p>
        )}

        <div className="text-center mt-4 text-sm text-gray-600">
          <a href="/createProfile" className="underline">
            Create Profile ➜
          </a>
        </div>
      </div>
    </div>
  );
}
