import express from "express";
import { getPatientProfile } from "../controllers/patientControllers.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/profile", authMiddleware, getPatientProfile);

export default router;