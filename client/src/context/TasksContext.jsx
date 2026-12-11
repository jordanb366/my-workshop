import { createContext, useState, useEffect } from "react";
import { taskService } from "../services/taskService";

export const TasksContext = createContext();

export const TasksProvider = ({ children, userId }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId) {
      fetchTasks();
    }
  }, [userId]);

  const fetchTasks = async () => {
    if (!userId) return;

    setLoading(true);
    try {
      const response = await taskService.getAll(userId);
      setTasks(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (taskData) => {
    try {
      const response = await taskService.create({
        userId,
        ...taskData,
      });
      setTasks([response.data.data, ...tasks]);
      setError(null);
      return response.data.data;
    } catch (err) {
      setError(err.message);
      console.error("Error creating task:", err);
      throw err;
    }
  };

  const updateTask = async (id, taskData) => {
    try {
      const response = await taskService.update(id, taskData);
      setTasks(tasks.map((t) => (t._id === id ? response.data.data : t)));
      setError(null);
      return response.data.data;
    } catch (err) {
      setError(err.message);
      console.error("Error updating task:", err);
      throw err;
    }
  };

  const completeTask = async (id) => {
    try {
      const response = await taskService.complete(id);
      setTasks(tasks.map((t) => (t._id === id ? response.data.data.task : t)));
      setError(null);
      return response.data.data;
    } catch (err) {
      setError(err.message);
      console.error("Error completing task:", err);
      throw err;
    }
  };

  const deleteTask = async (id) => {
    try {
      await taskService.delete(id);
      setTasks(tasks.filter((t) => t._id !== id));
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error deleting task:", err);
      throw err;
    }
  };

  return (
    <TasksContext.Provider
      value={{
        tasks,
        loading,
        error,
        createTask,
        updateTask,
        completeTask,
        deleteTask,
        fetchTasks,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
};
