import axios from "./axios";

// Fetch tasks with optional filter
export const getTasks = async (filter = "") => {
  try {
    let url = "tasks/";
    if (filter === "active") url += "?is_completed=false";
    else if (filter === "completed") url += "?is_completed=true";

    const res = await axios.get(url);
    // DRF paginated response -> return only the results array
    return res.data.results || res.data;
  } catch (err) {
    throw new Error(err.response?.data?.detail || "Failed to fetch tasks");
  }
};

// Create a new task
export const createTask = async (task) => {
  try {
    const res = await axios.post("tasks/", task);
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.detail || "Failed to create task");
  }
};

// Update task (edit or toggle completion)
export const updateTask = async (id, updates) => {
  try {
    const res = await axios.patch(`tasks/${id}/`, updates);
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.detail || "Failed to update task");
  }
};

// Delete task
export const deleteTask = async (id) => {
  try {
    await axios.delete(`tasks/${id}/`);
    return true;
  } catch (err) {
    throw new Error(err.response?.data?.detail || "Failed to delete task");
  }
};
