const express = require("express");
const router = express.Router();
const Achievement = require("../models/Achievement");

/**
 * GET /api/achievements
 * Get all achievements for a user
 */
router.get("/", async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId query parameter is required",
      });
    }

    const achievements = await Achievement.find({ userId }).sort({
      unlockedAt: -1,
    });

    res.json({
      success: true,
      count: achievements.length,
      data: achievements,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * POST /api/achievements
 * Create a new achievement (unlock an achievement for a user)
 */
router.post("/", async (req, res) => {
  try {
    const { userId, achievementType, title, description, xpReward } = req.body;

    if (!userId || !achievementType || !title) {
      return res.status(400).json({
        success: false,
        message: "userId, achievementType, and title are required",
      });
    }

    // Check if achievement already exists
    const existingAchievement = await Achievement.findOne({
      userId,
      achievementType,
    });

    if (existingAchievement) {
      return res.status(400).json({
        success: false,
        message: "Achievement already unlocked",
      });
    }

    const achievement = new Achievement({
      userId,
      achievementType,
      title,
      description,
      xpReward: xpReward || 0,
      unlockedAt: new Date(),
    });

    await achievement.save();

    res.status(201).json({
      success: true,
      message: "Achievement unlocked successfully",
      data: achievement,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
