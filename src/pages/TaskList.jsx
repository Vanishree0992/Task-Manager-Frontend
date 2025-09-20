import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";
import { getTasks, createTask, updateTask, deleteTask } from "../api/tasks";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch tasks from backend with current filter
  const fetchTasks = async (currentFilter = filter) => {
    setLoading(true);
    try {
      const data = await getTasks(currentFilter);
      setTasks(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch + when filter changes
  useEffect(() => {
    fetchTasks(filter);
  }, [filter]);

  // Add new task
  const handleAdd = async (task) => {
    try {
      await createTask(task);
      fetchTasks(filter); // refresh with current filter
    } catch (err) {
      setError(err.message);
    }
  };

  // Update task (toggle complete or edit)
  const handleUpdate = async (id, updates) => {
    try {
      await updateTask(id, updates);
      fetchTasks(filter); // refresh with current filter
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(id);
      fetchTasks(filter); // refresh with current filter
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4 text-pink-700">Your Tasks</h1>

      {/* Error Message */}
      {error && <p className="text-red-500 mb-2">{error}</p>}

      {/* Task Form always on top */}
      <TaskForm onSubmit={handleAdd} />

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-4">
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded-lg transition ${
              filter === f
                ? f === "all"
                  ? "bg-pink-300 text-white"
                  : f === "active"
                  ? "bg-yellow-300 text-white"
                  : "bg-green-300 text-white"
                : f === "all"
                ? "bg-pink-100 text-pink-800 hover:bg-pink-200"
                : f === "active"
                ? "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                : "bg-green-100 text-green-800 hover:bg-green-200"
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Loading State */}
      {loading && <p className="text-gray-500 mb-2">Loading tasks...</p>}

      {/* Task List below the form */}
      <div className="flex flex-col gap-3">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))
        ) : (
          !loading && (
            <p className="text-gray-500 text-center mt-4">No tasks found.</p>
          )
        )}
      </div>
    </div>
  );
}
