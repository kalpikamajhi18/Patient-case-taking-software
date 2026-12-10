import express from "express";
import { addCase, getMyCases } from "../controllers/caseControllers.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/add", authMiddleware, addCase);
router.get("/my-cases", authMiddleware, getMyCases);

export default router;