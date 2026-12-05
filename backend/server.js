import express from "express";
import dotenv from "dotenv";
import db from "./config/db.js";
import authrouter from "./routes/authRoutes.js";
import patientrouter from "./routes/patientRoutes.js";
import authMiddleware from "./middleware/authMiddleware.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/auth", authrouter);
app.use("/api/patient", patientrouter);
app.get("/", (req, res) => {
  res.send("Patient Case Taking API is running!");
});

app.get("/api/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Profile accessed successfully",
    user: req.user
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});