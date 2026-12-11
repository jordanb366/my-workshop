import { createContext, useState, useEffect } from "react";
import { achievementService } from "../services/achievementService";

export const AchievementsContext = createContext();

export const AchievementsProvider = ({ children, userId }) => {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (userId) {
      fetchAchievements();
    }
  }, [userId]);

  const fetchAchievements = async () => {
    if (!userId) return;

    setLoading(true);
    try {
      const response = await achievementService.getAll(userId);
      setAchievements(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching achievements:", err);
    } finally {
      setLoading(false);
    }
  };

  const unlockAchievement = async (achievementData) => {
    try {
      const response = await achievementService.unlock({
        userId,
        ...achievementData,
      });
      setAchievements([response.data.data, ...achievements]);
      setError(null);
      return response.data.data;
    } catch (err) {
      setError(err.message);
      console.error("Error unlocking achievement:", err);
      throw err;
    }
  };

  return (
    <AchievementsContext.Provider
      value={{
        achievements,
        loading,
        error,
        unlockAchievement,
        fetchAchievements,
      }}
    >
      {children}
    </AchievementsContext.Provider>
  );
};
