const mongoose = require("mongoose");

const IdeaSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User ID is required"],
    },
    title: {
      type: String,
      required: [true, "Idea title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      default: "",
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    status: {
      type: String,
      enum: {
        values: ["captured", "brainstorming", "planning", "converted"],
        message:
          "Status must be captured, brainstorming, planning, or converted",
      },
      default: "captured",
    },
    tags: {
      type: [String],
      default: [],
    },
    convertedToProjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// Index for faster queries
IdeaSchema.index({ userId: 1, status: 1 });

module.exports = mongoose.model("Idea", IdeaSchema);
