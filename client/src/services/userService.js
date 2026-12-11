import api from "./api";

export const userService = {
  // Get user by ID
  getById: (id) => api.get(`/users/${id}`),

  // Create a new user
  create: (userData) => api.post("/users", userData),

  // Update a user
  update: (id, userData) => api.put(`/users/${id}`, userData),

  // Delete a user
  delete: (id) => api.delete(`/users/${id}`),
};
