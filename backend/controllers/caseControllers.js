import db from "../config/db.js";

export const addCase = async (req, res) => {
  try {
    const {
      problem,
      duration,
      symptoms,
      severity,
      previous_treatment,
      additional_notes
    } = req.body;

    if (!problem) {
      return res.status(400).json({
        message: "Problem is required"
      });
    }

    // Patient ki ID find karna
    const [patient] = await db.query(
      "SELECT id FROM patients WHERE user_id = ?",
      [req.user.id]
    );

    if (patient.length === 0) {
      return res.status(404).json({
        message: "Patient not found"
      });
    }

    // Case save karna
    await db.query(
      `INSERT INTO cases
      (patient_id, problem, duration, symptoms, severity,
       previous_treatment, additional_notes)
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        patient[0].id,
        problem,
        duration,
        symptoms,
        severity,
        previous_treatment,
        additional_notes
      ]
    );

    res.status(201).json({
      message: "Case submitted successfully"
    });

  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      message: "Server error"
    });
  }
};


export const getMyCases = async (req, res) => {
  try {
    const [patient] = await db.query(
      "SELECT id FROM patients WHERE user_id = ?",
      [req.user.id]
    );

    if (patient.length === 0) {
      return res.status(404).json({
        message: "Patient not found"
      });
    }

    const [cases] = await db.query(
      "SELECT * FROM cases WHERE patient_id = ? ORDER BY created_at DESC",
      [patient[0].id]
    );

    res.status(200).json({
      cases
    });

  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      message: "Server error"
    });
  }
};