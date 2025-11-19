"use client";

import { useState } from "react";

export default function TaskForm({ addTask }: { addTask: (text: string) => void }) {
  const [text, setText] = useState("");

  return (
    <div className="flex gap-2 mb-6">
      <input
        className="border border-gray-400 rounded-md p-2 w-full bg-white text-black
        outline-none focus:border-black"
        placeholder="Enter task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        className="border border-black px-4 py-2 rounded-md text-black 
        hover:bg-gray-200 transition"
        onClick={() => {
          if (text.trim()) addTask(text);
          setText("");
        }}
      >
        Add
      </button>
    </div>
  );
}
