import api from "./api";

export const projectService = {
  // Get all projects for a user
  getAll: (userId) => api.get("/projects", { params: { userId } }),

  // Get a single project
  getById: (id) => api.get(`/projects/${id}`),

  // Create a new project
  create: (projectData) => api.post("/projects", projectData),

  // Update a project
  update: (id, projectData) => api.put(`/projects/${id}`, projectData),

  // Delete a project
  delete: (id) => api.delete(`/projects/${id}`),
};
