const mongoose = require("mongoose");

const AchievementSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
    achievementType: {
      type: String,
      enum: {
        values: [
          "first-project",
          "first-task",
          "five-tasks",
          "ten-tasks",
          "level-5",
          "level-10",
        ],
        message: "Invalid achievement type",
      },
      required: [true, "Achievement type is required"],
    },
    title: {
      type: String,
      required: [true, "Achievement title is required"],
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      default: "",
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    xpReward: {
      type: Number,
      default: 0,
      min: 0,
    },
    unlockedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

// Index for faster queries
AchievementSchema.index({ userId: 1, achievementType: 1 });

module.exports = mongoose.model("Achievement", AchievementSchema);
