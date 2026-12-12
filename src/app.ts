// import express from "express";
// import cors from "cors";
// import courseRoutes from "./modules/courses/course.routes.js";
// import authRoutes from './modules/auth/auth.routes.js';
// const app = express();

// app.use(
//   cors({
//     origin: process.env.FRONTEND_URL || "http://localhost:3000",
//     credentials: true,
//   })
// );
// app.use(express.json());

// // Health check (useful for Render deployment)
// app.get("/health", (_req, res) => {
//   res.status(200).json({ status: "ok", service: "UnifiedExamPrep API" });
// });

// // Versioned API routes
// app.use("/api/v1/auth", authRoutes);
// app.use("/api/v1/courses", courseRoutes);

// export default app;


import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import authRoutes from "./modules/auth/auth.routes.js";
import courseRoutes from "./modules/courses/course.routes.js";

const app = express();

// Trust Render's reverse proxy so req.ip resolves to the real client IP
app.set("trust proxy", 1);

// Security headers
app.use(helmet());

// Strict CORS (strips accidental trailing slash)
const allowedOrigin = (
  process.env.FRONTEND_URL || "http://localhost:3000"
).replace(/\/$/, "");

app.use(
  cors({
    origin: allowedOrigin,
    credentials: true,
  })
);

// Limit JSON body size to prevent large-payload DoS
app.use(express.json({ limit: "1mb" }));

// General API rate limit: 150 requests per 15 minutes per IP
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 150,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests. Please try again later." },
});

app.use("/api", generalLimiter);

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/courses", courseRoutes);

export default app;