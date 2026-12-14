import db from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const register = async (req, res) => {
  try {
    const { name, email, phone, age, gender, password, blood_group, address } = req.body;
    

    // Check required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required"
      });
    }

    // Check if user already exists
    const [existingUser] = await db.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const [result] = await db.query(
      `INSERT INTO users (name, email, password, role)
       VALUES (?, ?, ?, ?)`,
      [name, email, hashedPassword, "patient"]
    );

    const userId = result.insertId;

    // Generate Patient ID
    const patientId = `PAT${String(userId).padStart(3, "0")}`;

    // Insert patient details
    
     await db.query(
      `INSERT INTO patients
       (user_id, patient_id, age, gender, phone, blood_group, address)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [userId, patientId, age || null, gender || null, phone || null, blood_group|| null, address||null]
    );
     
    return res.status(201).json({
      message: "Patient registered successfully",
      patientId
    });

  } catch (error) {
    console.log("Registration Error:", error.message);

    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};



// Patient Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    // Find user
    const [users] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const user = users[0];

    // Verify password
    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.log("Login Error:", error.message);

    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};



