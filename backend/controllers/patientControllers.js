import db from "../config/db.js";

export const getPatientProfile = async (req, res) => {
  try {
    const [result] = await db.query(
      `SELECT users.name, users.email,
              patients.patient_id, patients.age,
              patients.gender, patients.phone,
              patients.blood_group, patients.address
       FROM users
       JOIN patients ON users.id = patients.user_id
       WHERE users.id = ?`,
      [req.user.id]
    );

    if (result.length === 0) {
      return res.status(404).json({
        message: "Patient not found"
      });
    }

    res.status(200).json({
      patient: result[0]
    });

  } catch (error) {
    res.status(500).json({
      message: "Server error"
    });
  }
};


export const addMedicalHistory = async (req, res) => {
  try {
    const {
      previous_diseases,
      allergies,
      current_medications
    } = req.body;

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

    // Medical history save karna
    await db.query(
      `INSERT INTO medical_history
      (patient_id, previous_diseases, allergies, current_medications)
      VALUES (?, ?, ?, ?)`,
      [
        patient[0].id,
        previous_diseases,
        allergies,
        current_medications
      ]
    );

    res.status(201).json({
      message: "Medical history saved successfully"
    });

  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      message: "Server error"
    });
  }
};


export const getMedicalHistory = async (req, res) => {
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

    const [history] = await db.query(
      "SELECT * FROM medical_history WHERE patient_id = ?",
      [patient[0].id]
    );

    res.status(200).json({
      history
    });

  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      message: "Server error"
    });
  }
};


export const getAllPatients = async (req, res) => {
  try {
    const [patients] = await db.query(`
      SELECT 
        p.id,
        p.patient_id,
        p.age,
        p.gender,
        p.phone,
        u.name,
        u.email
      FROM patients p
      JOIN users u ON p.user_id = u.id
      ORDER BY p.id DESC
    `);

    res.status(200).json({
      patients
    });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Server error"
    });
  }
};

export const getPatientDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const [patients] = await db.query(
      `SELECT 
        p.id,
        p.patient_id,
        p.age,
        p.gender,
        p.phone,
        p.blood_group,
        p.address,
        u.name,
        u.email
      FROM patients p
      JOIN users u ON p.user_id = u.id
      WHERE p.id = ?`,
      [id]
    );

    if (patients.length === 0) {
      return res.status(404).json({
        message: "Patient not found"
      });
    }

    res.status(200).json({
      patient: patients[0]
    });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Server error"
    });
  }
};

export const getPatientMedicalHistory = async (req, res) => {
  try {
    const { id } = req.params;

    const [history] = await db.query(
      `SELECT *
       FROM medical_history
       WHERE patient_id = ?
       ORDER BY id DESC`,
      [id]
    );

    res.status(200).json({
      medicalHistory: history
    });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Server error"
    });
  }
};

export const getTodaysPatients = async (req, res) => {
  try {
    const [result] = await db.query(`
      SELECT COUNT(DISTINCT patient_id) AS total
      FROM cases
      WHERE DATE(created_at) = CURDATE()
    `);

    res.status(200).json({
      totalPatients: result[0].total
    });

  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Server error"
    });
  }
};