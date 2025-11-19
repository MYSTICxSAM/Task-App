"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [userName, setUserName] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/");
  };

  // Fetch user name from backend
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch("https://task-app-fqtu.onrender.com/api/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((user) => setUserName(user.name))
      .catch(() => setUserName(""));
  }, []);

  return (
    <nav className="w-full bg-black text-white py-4 px-6 flex justify-between items-center">
      <h1 className="text-lg font-semibold">Task App</h1>

      <div className="flex items-center gap-4">
        <span className="text-gray-300">Hello {userName}</span>

        <button
          onClick={handleLogout}
          className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
