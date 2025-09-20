import { useState } from "react";
import TaskForm from "./TaskForm";

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);

  const handleToggleComplete = () => {
    onUpdate(task.id, { is_completed: !task.is_completed });
  };

  const handleUpdate = (updatedTask) => {
    onUpdate(task.id, updatedTask);
    setIsEditing(false);
  };

  return (
    <div
      className={`p-4 rounded-lg shadow-sm transition ${
        task.is_completed ? "bg-green-50" : "bg-white"
      } hover:shadow-md`}
    >
      {!isEditing ? (
        <div className="flex justify-between items-start">
          <div>
            <h3
              className={`font-semibold text-lg ${
                task.is_completed ? "line-through text-gray-400" : "text-gray-800"
              }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p
                className={`mt-1 text-sm ${
                  task.is_completed ? "line-through text-gray-400" : "text-gray-600"
                }`}
              >
                {task.description}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleToggleComplete}
              className={`px-2 py-1 rounded-lg text-white ${
                task.is_completed
                  ? "bg-gray-400 hover:bg-gray-500"
                  : "bg-green-400 hover:bg-green-500"
              } transition`}
            >
              {task.is_completed ? "Undo" : "Done"}
            </button>
            <button
              onClick={() => setIsEditing(true)}
              className="px-2 py-1 rounded-lg bg-yellow-200 hover:bg-yellow-300 transition"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="px-2 py-1 rounded-lg bg-red-400 hover:bg-red-500 text-white transition"
            >
              Delete
            </button>
          </div>
        </div>
      ) : (
        <TaskForm
          taskToEdit={task}
          onSubmit={handleUpdate}
          onCancel={() => setIsEditing(false)}
        />
      )}
    </div>
  );
}
