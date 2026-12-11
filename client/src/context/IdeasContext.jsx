import { createContext, useState, useEffect } from "react";
import { ideaService } from "../services/ideaService";

export const IdeasContext = createContext();

export const IdeasProvider = ({ children, userId }) => {
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId) {
      fetchIdeas();
    }
  }, [userId]);

  const fetchIdeas = async () => {
    if (!userId) return;

    setLoading(true);
    try {
      const response = await ideaService.getAll(userId);
      setIdeas(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching ideas:", err);
    } finally {
      setLoading(false);
    }
  };

  const createIdea = async (ideaData) => {
    try {
      const response = await ideaService.create({
        userId,
        ...ideaData,
      });
      setIdeas([response.data.data, ...ideas]);
      setError(null);
      return response.data.data;
    } catch (err) {
      setError(err.message);
      console.error("Error creating idea:", err);
      throw err;
    }
  };

  const updateIdea = async (id, ideaData) => {
    try {
      const response = await ideaService.update(id, ideaData);
      setIdeas(ideas.map((i) => (i._id === id ? response.data.data : i)));
      setError(null);
      return response.data.data;
    } catch (err) {
      setError(err.message);
      console.error("Error updating idea:", err);
      throw err;
    }
  };

  const convertIdea = async (id, projectData = {}) => {
    try {
      const response = await ideaService.convert(id, projectData);
      setIdeas(ideas.map((i) => (i._id === id ? response.data.data.idea : i)));
      setError(null);
      return response.data.data;
    } catch (err) {
      setError(err.message);
      console.error("Error converting idea:", err);
      throw err;
    }
  };

  const deleteIdea = async (id) => {
    try {
      await ideaService.delete(id);
      setIdeas(ideas.filter((i) => i._id !== id));
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error deleting idea:", err);
      throw err;
    }
  };

  return (
    <IdeasContext.Provider
      value={{
        ideas,
        loading,
        error,
        createIdea,
        updateIdea,
        convertIdea,
        deleteIdea,
        fetchIdeas,
      }}
    >
      {children}
    </IdeasContext.Provider>
  );
};
