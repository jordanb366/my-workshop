import { createContext, useState, useEffect } from "react";
import { userService } from "../services/userService";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // For now, hardcode a user ID - you'll change this to login later
  const userId = "YOUR_USER_ID"; // We'll set this after creating first user

  useEffect(() => {
    if (userId) {
      fetchUser();
    }
  }, [userId]);

  const fetchUser = async () => {
    setLoading(true);
    try {
      const response = await userService.getById(userId);
      setUser(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching user:", err);
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (userData) => {
    setLoading(true);
    try {
      const response = await userService.update(userId, userData);
      setUser(response.data.data);
      setError(null);
      return response.data.data;
    } catch (err) {
      setError(err.message);
      console.error("Error updating user:", err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        userId,
        loading,
        error,
        updateUser,
        fetchUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
