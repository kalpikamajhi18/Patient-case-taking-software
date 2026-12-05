import express from "express";
import { register, login } from "../controllers/authControllers.js";

const router = express.Router();

// Patient Registration API
router.post("/register", register);
router.post("/login", login);
export default router;