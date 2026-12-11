import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import doctorMiddleware from "../middleware/doctorMiddleware.js";
import { getAllPatients, getPatientDetails, getPatientMedicalHistory } from "../controllers/patientControllers.js";
import { getPatientCases, addPrescription } from "../controllers/caseControllers.js";

const router = express.Router();

router.get("/dashboard",authMiddleware,doctorMiddleware,(req, res) => {
    res.json({
      message: "Welcome to Doctor Dashboard"
    });
  }
);

router.get("/test", (req, res) => {
  res.send("Doctor route working");
});

router.get( "/patients",authMiddleware, doctorMiddleware, getAllPatients);

router.get( "/patients/:id",authMiddleware, doctorMiddleware, getPatientDetails);

router.get(
  "/patients/:id/medical-history",
  authMiddleware,
  doctorMiddleware,
  getPatientMedicalHistory
);

router.get(
  "/patients/:id/cases",
  authMiddleware,
  doctorMiddleware,
  getPatientCases
);

router.post(
  "/cases/:caseId/prescription",
  authMiddleware,
  doctorMiddleware,
  addPrescription
);
export default router;