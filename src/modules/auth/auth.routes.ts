// import { Router } from "express";
// import { login, getMe } from "./auth.controller.js";
// import { authenticate } from "../../middleware/auth.middleware.js";

// const router = Router();

// router.post("/login", login);
// router.get("/me", authenticate, getMe);

// export default router;

import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as z from "zod";
import { login, getMe } from "./auth.controller.js";
import { authenticate } from "../../middleware/auth.middleware.js";
import { validateBody } from "../../middleware/validate.middleware.js";

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 login attempts per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please wait 15 minutes and try again.",
  },
});

const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

router.post("/login", authLimiter, validateBody(loginSchema), login);
router.get("/me", authenticate, getMe);

export default router;