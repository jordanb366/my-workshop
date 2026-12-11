import api from "./api";

export const achievementService = {
  // Get all achievements for a user
  getAll: (userId) => api.get("/achievements", { params: { userId } }),

  // Unlock an achievement
  unlock: (achievementData) => api.post("/achievements", achievementData),
};
