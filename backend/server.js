import express from "express";
import dotenv from "dotenv";
import db from "./config/db.js";
import authrouter from "./routes/authRoutes.js";
import patientrouter from "./routes/patientRoutes.js";
import authMiddleware from "./middleware/authMiddleware.js";
import caseRoutes from "./routes/caseRoutes.js"
import doctorRoutes from "./routes/doctorRoutes.js";
import cors from 'cors'

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json());

app.use("/api/doctor", doctorRoutes);
app.use("/api/auth", authrouter);
app.use("/api/patient", patientrouter);
app.use("/api/case", caseRoutes);



app.get("/", (req, res) => {
  res.send("Patient Case Taking API is running!");
});
// console.log("firstfbjs")
// app.get("/doctor/test", (req, res) => {
//   res.send("Doctor route working");
// });
// app.get("/check", (req, res) => {
//   res.send("server route is running!");
// });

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