import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import doctorMiddleware from "../middleware/doctorMiddleware.js";
import { getAllPatients, getPatientDetails, getPatientMedicalHistory, getTodaysPatients } from "../controllers/patientControllers.js";
import { getPatientCases, addPrescription , getTotalPrescriptions, getRecentPatients, filterRecentPatients} from "../controllers/caseControllers.js";

const router = express.Router();
router.get(
  "/dashboard",
  authMiddleware,
  doctorMiddleware,
  getAllPatients
);

// router.get("/test", (req, res) => {
//   res.send("Doctor route working");
// });

router.get( "/patients",authMiddleware, doctorMiddleware, getAllPatients);
router.get(
  "/today-patients",
  authMiddleware,
  doctorMiddleware,
  getTodaysPatients
);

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

router.get(
  "/total-prescriptions",
  authMiddleware,
  doctorMiddleware,
  getTotalPrescriptions
);

router.get(
  "/recent-patients",
  authMiddleware,
  doctorMiddleware,
  getRecentPatients
);
router.get(
  "/filter-patients",
  authMiddleware,
  doctorMiddleware,
  filterRecentPatients
);

export default router;