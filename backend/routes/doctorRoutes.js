import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import doctorMiddleware from "../middleware/doctorMiddleware.js";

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
export default router;