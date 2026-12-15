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

export const getPatientCases = async (req, res) => {
  try {
    const { id } = req.params;

    const [cases] = await db.query(
      `SELECT *
       FROM cases
       WHERE patient_id = ?
       ORDER BY id DESC`,
      [id]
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

export const addPrescription = async (req, res) => {
  try {
    const { caseId } = req.params;
    const { diagnosis, medicines, advice } = req.body;

    const [result] = await db.query(
      `INSERT INTO prescriptions
       (case_id, doctor_id, diagnosis, medicines, advice)
       VALUES (?, ?, ?, ?, ?)`,
      [
        caseId,
        req.user.id,
        diagnosis,
        JSON.stringify(medicines),
        advice
      ]
    );

    res.status(201).json({
      message: "Prescription added successfully",
      prescriptionId: result.insertId
    });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Server error"
    });
  }
};

export const getMyPrescriptions = async (req, res) => {
  try {
    const [prescriptions] = await db.query(
      `SELECT 
        pr.id,
        pr.diagnosis,
        pr.medicines,
        pr.advice,
        pr.created_at,
        c.problem
      FROM prescriptions pr
      JOIN cases c ON pr.case_id = c.id
      JOIN patients p ON c.patient_id = p.id
      WHERE p.user_id = ?
      ORDER BY pr.id DESC`,
      [req.user.id]
    );

    res.status(200).json({
      prescriptions
    });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Server error"
    });
  }
};

export const getTotalPrescriptions = async (req, res) => {
  try {
    const [result] = await db.query(
      "SELECT COUNT(*) AS total FROM prescriptions"
    );

    res.status(200).json({
      totalPrescriptions: result[0].total
    });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Server error"
    });
  }
};

export const getRecentPatients = async (req, res) => {
  try {
    const [patients] = await db.query(`
      SELECT
        p.patient_id,
        u.name,
        p.age,
        c.problem,
        c.created_at
      FROM cases c
      JOIN patients p ON c.patient_id = p.id
      JOIN users u ON p.user_id = u.id
      ORDER BY c.created_at DESC
      LIMIT 5
    `);

    res.status(200).json({ patients });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Server error" });
  }
};
export const filterRecentPatients = async (req, res) => {
  try {
    const [patients] = await db.query(`
      SELECT
        p.id,
        p.patient_id,
        u.name,
        p.age,
        p.gender,
        p.phone,
        c.problem,
        c.symptoms,
        c.duration,
        c.created_at
      FROM cases c
      JOIN patients p ON c.patient_id = p.id
      JOIN users u ON p.user_id = u.id
      ORDER BY c.created_at DESC
      
    `);

    res.status(200).json({ patients });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Server error" });
  }
};