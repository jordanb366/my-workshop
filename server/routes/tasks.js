const express = require("express");
const router = express.Router();
const Task = require("../models/Task");
const User = require("../models/User");

/**
 * GET /api/tasks
 * Get all tasks for a user
 */
router.get("/", async (req, res) => {
  try {
    const { userId, status, projectId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId query parameter is required",
      });
    }

    const filter = { userId };
    if (status) filter.status = status;
    if (projectId) filter.projectId = projectId;

    const tasks = await Task.find(filter)
      .populate("projectId")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * GET /api/tasks/:id
 * Get a single task
 */
router.get("/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate("projectId");

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.json({
      success: true,
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * POST /api/tasks
 * Create a new task
 */
router.post("/", async (req, res) => {
  try {
    const {
      userId,
      projectId,
      title,
      description,
      priority,
      dueDate,
      estimatedHours,
      xpReward,
    } = req.body;

    if (!userId || !title) {
      return res.status(400).json({
        success: false,
        message: "userId and title are required",
      });
    }

    const task = new Task({
      userId,
      projectId,
      title,
      description,
      priority,
      dueDate,
      estimatedHours,
      xpReward: xpReward || 10,
      status: "todo",
    });

    await task.save();

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * PUT /api/tasks/:id
 * Update a task
 */
router.put("/:id", async (req, res) => {
  try {
    const {
      title,
      description,
      status,
      priority,
      dueDate,
      estimatedHours,
      xpReward,
    } = req.body;

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      {
        title,
        description,
        status,
        priority,
        dueDate,
        estimatedHours,
        xpReward,
      },
      { new: true, runValidators: true },
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.json({
      success: true,
      message: "Task updated successfully",
      data: task,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * DELETE /api/tasks/:id
 * Delete a task
 */
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    res.json({
      success: true,
      message: "Task deleted successfully",
      data: task,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * PATCH /api/tasks/:id/complete
 * Mark a task as complete and award XP
 */
router.patch("/:id/complete", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    if (task.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "Task is already completed",
      });
    }

    // Update task
    task.status = "completed";
    task.completedAt = new Date();
    await task.save();

    // Award XP to user
    const user = await User.findById(task.userId);
    if (user) {
      user.totalXP += task.xpReward;
      // Level up every 100 XP
      user.level = Math.floor(user.totalXP / 100) + 1;
      await user.save();
    }

    res.json({
      success: true,
      message: `Task completed! +${task.xpReward} XP earned`,
      data: {
        task,
        user,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
