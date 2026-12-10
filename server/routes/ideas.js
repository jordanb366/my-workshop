const express = require("express");
const router = express.Router();
const Idea = require("../models/Idea");
const Project = require("../models/Project");

/**
 * GET /api/ideas
 * Get all ideas for a user
 */
router.get("/", async (req, res) => {
  try {
    const { userId, status } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId query parameter is required",
      });
    }

    const filter = { userId };
    if (status) filter.status = status;

    const ideas = await Idea.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: ideas.length,
      data: ideas,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * GET /api/ideas/:id
 * Get a single idea
 */
router.get("/:id", async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({
        success: false,
        message: "Idea not found",
      });
    }

    res.json({
      success: true,
      data: idea,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * POST /api/ideas
 * Create a new idea
 */
router.post("/", async (req, res) => {
  try {
    const { userId, title, description, tags } = req.body;

    if (!userId || !title) {
      return res.status(400).json({
        success: false,
        message: "userId and title are required",
      });
    }

    const idea = new Idea({
      userId,
      title,
      description,
      tags: tags || [],
      status: "captured",
    });

    await idea.save();

    res.status(201).json({
      success: true,
      message: "Idea created successfully",
      data: idea,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * PUT /api/ideas/:id
 * Update an idea
 */
router.put("/:id", async (req, res) => {
  try {
    const { title, description, status, tags } = req.body;

    const idea = await Idea.findByIdAndUpdate(
      req.params.id,
      { title, description, status, tags },
      { new: true, runValidators: true },
    );

    if (!idea) {
      return res.status(404).json({
        success: false,
        message: "Idea not found",
      });
    }

    res.json({
      success: true,
      message: "Idea updated successfully",
      data: idea,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * DELETE /api/ideas/:id
 * Delete an idea
 */
router.delete("/:id", async (req, res) => {
  try {
    const idea = await Idea.findByIdAndDelete(req.params.id);

    if (!idea) {
      return res.status(404).json({
        success: false,
        message: "Idea not found",
      });
    }

    res.json({
      success: true,
      message: "Idea deleted successfully",
      data: idea,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * PATCH /api/ideas/:id/convert
 * Convert an idea to a project
 */
router.patch("/:id/convert", async (req, res) => {
  try {
    const { projectData } = req.body;

    const idea = await Idea.findById(req.params.id);

    if (!idea) {
      return res.status(404).json({
        success: false,
        message: "Idea not found",
      });
    }

    // Create project from idea
    const project = new Project({
      userId: idea.userId,
      title: projectData?.title || idea.title,
      description: projectData?.description || idea.description,
      status: "active",
      priority: projectData?.priority || "medium",
      dueDate: projectData?.dueDate,
    });

    await project.save();

    // Update idea to mark as converted
    idea.status = "converted";
    idea.convertedToProjectId = project._id;
    await idea.save();

    res.json({
      success: true,
      message: "Idea converted to project successfully",
      data: {
        idea,
        project,
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
