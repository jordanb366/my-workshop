require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorHandler");

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// ==================== MIDDLEWARE ====================

// CORS - Allow requests from frontend
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Parse JSON bodies
app.use(express.json());

// HTTP request logger
app.use(morgan("dev"));

// ==================== ROUTES ====================

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "✅ Server is running!",
    timestamp: new Date().toISOString(),
  });
});

// API Routes (to be created in Phase 4)
// Uncomment these after creating the route files

// app.use('/api/users', require('./routes/users'));
// app.use('/api/projects', require('./routes/projects'));
// app.use('/api/tasks', require('./routes/tasks'));
// app.use('/api/ideas', require('./routes/ideas'));
// app.use('/api/achievements', require('./routes/achievements'));

// ==================== ERROR HANDLING ====================

// 404 - Route not found
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

// Global error handler (must be last)
app.use(errorHandler);

// ==================== START SERVER ====================

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || "development";

app.listen(PORT, () => {
  console.log("\n╔════════════════════════════════════════╗");
  console.log("║   🚀 MY WORKSHOP SERVER STARTED 🚀    ║");
  console.log("╚════════════════════════════════════════╝\n");
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📍 API base URL: http://localhost:${PORT}/api`);
  console.log(`🔧 Environment: ${NODE_ENV}\n`);
});
