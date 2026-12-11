import api from "./api";

export const taskService = {
  // Get all tasks (with optional filters)
  getAll: (userId, filters = {}) =>
    api.get("/tasks", { params: { userId, ...filters } }),

  // Get a single task
  getById: (id) => api.get(`/tasks/${id}`),

  // Create a new task
  create: (taskData) => api.post("/tasks", taskData),

  // Update a task
  update: (id, taskData) => api.put(`/tasks/${id}`, taskData),

  // Delete a task
  delete: (id) => api.delete(`/tasks/${id}`),

  // Mark task as complete (awards XP)
  complete: (id) => api.patch(`/tasks/${id}/complete`),
};
