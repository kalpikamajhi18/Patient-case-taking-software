import express from "express";
import { getPatientProfile, addMedicalHistory, getMedicalHistory } from "../controllers/patientControllers.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { getMyPrescriptions } from "../controllers/caseControllers.js";

const router = express.Router();

router.get("/profile", authMiddleware, getPatientProfile);
router.post("/medical-history",  authMiddleware,addMedicalHistory);
router.get("/medical-history", authMiddleware, getMedicalHistory);
router.get(
  "/prescriptions",
  authMiddleware,
  getMyPrescriptions
);

export default router;