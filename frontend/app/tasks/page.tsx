"use client";

import { useState, useEffect } from "react";
import TaskItem from "../components/TaskItem";
import TaskForm from "../components/TaskForm";
import Navbar from "../components/Navbar";

const API_URL = "https://task-app-fqtu.onrender.com/api";

export default function TasksPage() {
  const [tasks, setTasks] = useState<
    { id: string; text: string; completed: boolean }[]
  >([]);

  const [loading, setLoading] = useState(true);

  // 🔐 PROTECT ROUTE — Redirect if NOT logged in
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/";
    }
  }, []);

  // 🔹 GET ALL TASKS (User-specific)
  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`${API_URL}/tasks`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setTasks(data);
        else setTasks([]); // avoid crash if backend sends error
        setLoading(false);
      })
      .catch(() => {
        setTasks([]);
        setLoading(false);
      });
  }, []);

  // 🔹 ADD TASK
  const addTask = async (text: string) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/tasks`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ text }),
    });

    const newTask = await res.json();

    if (newTask && newTask.id) {
      setTasks([...tasks, newTask]);
    }
  };

  // 🔹 TOGGLE COMPLETED
  const toggleTask = async (id: string) => {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const updated = await res.json();

    if (updated && updated.id) {
      setTasks(tasks.map((t) => (t.id === id ? updated : t)));
    }
  };

  // 🔹 DELETE TASK
  const removeTask = async (id: string) => {
    const token = localStorage.getItem("token");

    await fetch(`${API_URL}/tasks/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div>
      <Navbar /> {/* Shows username + logout */}

      <div className="max-w-lg mx-auto mt-12 px-4">
        <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Task Manager
        </h1>

        <div className="bg-white/60 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-gray-200">
          <TaskForm addTask={addTask} />

          <div className="mt-4">
            {loading && (
              <p className="text-gray-500 text-center">Loading tasks...</p>
            )}

            {!loading && tasks.length === 0 && (
              <p className="text-gray-500 text-center">No tasks added yet.</p>
            )}

            {Array.isArray(tasks) &&
              tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  toggle={() => toggleTask(task.id)}
                  remove={() => removeTask(task.id)}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
