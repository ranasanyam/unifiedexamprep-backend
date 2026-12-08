import express from "express";
import cors from "cors";
import courseRoutes from "./modules/courses/course.routes.js";
import authRoutes from './modules/auth/auth.routes.js';
const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());

// Health check (useful for Render deployment)
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "UnifiedExamPrep API" });
});

// Versioned API routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/courses", courseRoutes);

export default app;