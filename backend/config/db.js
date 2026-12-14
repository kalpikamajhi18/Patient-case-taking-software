import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const db = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: false,
  enableKeepAlive: true,
  allowPublicKeyRetrieval: true,
});

console.log("MySQL Connected Successfully!");
await db.query(
  `CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`
);

console.log("Database created successfully!");
await db.query(`USE ${process.env.DB_NAME}`)

await db.query(`
  CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('patient', 'doctor') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`);

console.log("Users table created successfully!");
await db.query(`
  CREATE TABLE IF NOT EXISTS patients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE,
    patient_id VARCHAR(20) UNIQUE,
    age INT,
    gender VARCHAR(20),
    phone VARCHAR(15),
    blood_group VARCHAR(5),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
  )
`);

console.log("Patients table created successfully!");
await db.query(`
  CREATE TABLE IF NOT EXISTS medical_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    previous_diseases TEXT,
    allergies TEXT,
    current_medications TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (patient_id) REFERENCES patients(id)
    ON DELETE CASCADE
  )
`);

console.log("Medical History table created successfully!");
await db.query(`
  CREATE TABLE IF NOT EXISTS cases (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    problem VARCHAR(255) NOT NULL,
    duration VARCHAR(100),
    symptoms TEXT,
    severity ENUM('mild', 'moderate', 'severe'),
    previous_treatment TEXT,
    additional_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (patient_id) REFERENCES patients(id)
    ON DELETE CASCADE
  )
`);

console.log("Cases table created successfully!");

await db.query(`
  CREATE TABLE IF NOT EXISTS prescriptions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    case_id INT NOT NULL,
    doctor_id INT NOT NULL,
    diagnosis TEXT,
    medicines JSON,
    advice TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (case_id) REFERENCES cases(id)
    ON DELETE CASCADE,

    FOREIGN KEY (doctor_id) REFERENCES users(id)
    ON DELETE CASCADE
  )
`);

console.log("Prescriptions table created successfully!");



export default db;