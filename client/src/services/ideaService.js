import api from "./api";

export const ideaService = {
  // Get all ideas for a user
  getAll: (userId, filters = {}) =>
    api.get("/ideas", { params: { userId, ...filters } }),

  // Get a single idea
  getById: (id) => api.get(`/ideas/${id}`),

  // Create a new idea
  create: (ideaData) => api.post("/ideas", ideaData),

  // Update an idea
  update: (id, ideaData) => api.put(`/ideas/${id}`, ideaData),

  // Delete an idea
  delete: (id) => api.delete(`/ideas/${id}`),

  // Convert idea to project
  convert: (id, projectData = {}) =>
    api.patch(`/ideas/${id}/convert`, { projectData }),
};
