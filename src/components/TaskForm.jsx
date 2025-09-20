import { useState, useEffect } from "react";

export default function TaskForm({ onSubmit, taskToEdit, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || "");
    } else {
      setTitle("");
      setDescription("");
    }
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Title is required");
    onSubmit({ title, description, is_completed: taskToEdit?.is_completed || false });
    setTitle("");
    setDescription("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-lg shadow-md mb-4 flex flex-col gap-3"
    >
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
      />
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-pink-300"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className={`px-4 py-2 rounded-lg text-white ${
            taskToEdit ? "bg-yellow-400 hover:bg-yellow-500" : "bg-pink-400 hover:bg-pink-500"
          } transition`}
        >
          {taskToEdit ? "Update Task" : "Add Task"}
        </button>
        {taskToEdit && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
