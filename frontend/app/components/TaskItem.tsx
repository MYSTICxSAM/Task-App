"use client";

export default function TaskItem({
  task,
  toggle,
  remove,
}: {
  task: { id: string; text: string; completed: boolean };
  toggle: () => void;
  remove: () => void;
}) {
  return (
    <div
      className="flex justify-between items-center p-3 mb-2 rounded-md
      border border-gray-300 bg-gray-100"
    >
      <span
        onClick={toggle}
        className={`cursor-pointer text-black 
        ${task.completed ? "line-through text-gray-500" : ""}`}
      >
        {task.text}
      </span>

      <button
        className="border border-red-600 text-red-600 px-3 py-1 rounded-md"
        onClick={remove}
      >
        Delete
      </button>
    </div>
  );
}
