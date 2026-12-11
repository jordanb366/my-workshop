import { createContext, useState, useEffect } from "react";
import { projectService } from "../services/projectService";

export const ProjectsContext = createContext();

export const ProjectsProvider = ({ children, userId }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId) {
      fetchProjects();
    }
  }, [userId]);

  const fetchProjects = async () => {
    if (!userId) return;

    setLoading(true);
    try {
      const response = await projectService.getAll(userId);
      setProjects(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching projects:", err);
    } finally {
      setLoading(false);
    }
  };

  const createProject = async (projectData) => {
    try {
      const response = await projectService.create({
        userId,
        ...projectData,
      });
      setProjects([response.data.data, ...projects]);
      setError(null);
      return response.data.data;
    } catch (err) {
      setError(err.message);
      console.error("Error creating project:", err);
      throw err;
    }
  };

  const updateProject = async (id, projectData) => {
    try {
      const response = await projectService.update(id, projectData);
      setProjects(projects.map((p) => (p._id === id ? response.data.data : p)));
      setError(null);
      return response.data.data;
    } catch (err) {
      setError(err.message);
      console.error("Error updating project:", err);
      throw err;
    }
  };

  const deleteProject = async (id) => {
    try {
      await projectService.delete(id);
      setProjects(projects.filter((p) => p._id !== id));
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error deleting project:", err);
      throw err;
    }
  };

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        loading,
        error,
        createProject,
        updateProject,
        deleteProject,
        fetchProjects,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  );
};
