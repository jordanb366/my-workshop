const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      default: null,
    },
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      default: "",
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    status: {
      type: String,
      enum: {
        values: ["todo", "in-progress", "completed"],
        message: "Status must be todo, in-progress, or completed",
      },
      default: "todo",
    },
    priority: {
      type: String,
      enum: {
        values: ["low", "medium", "high"],
        message: "Priority must be low, medium, or high",
      },
      default: "medium",
    },
    dueDate: Date,
    estimatedHours: {
      type: Number,
      default: 0,
      min: 0,
    },
    xpReward: {
      type: Number,
      default: 10,
      min: 0,
    },
    completedAt: Date,
  },
  {
    timestamps: true,
  },
);

// Index for faster queries
TaskSchema.index({ userId: 1, status: 1 });
TaskSchema.index({ projectId: 1 });

module.exports = mongoose.model("Task", TaskSchema);
