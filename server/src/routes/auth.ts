import { Router } from "express";
import {
  getCurrentUser,
  registerUser,
  loginUser,
} from "../controllers/auth.js";
import { auth } from "../middleware/auth.js";
import { loginLimiter, registerLimiter } from "../middleware/rateLimiter.js";

const authRouter = Router();

authRouter.get("/me", auth, getCurrentUser);
authRouter.post("/register", registerLimiter, registerUser);
authRouter.post("/login", loginLimiter, loginUser);

export { authRouter };
