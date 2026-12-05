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