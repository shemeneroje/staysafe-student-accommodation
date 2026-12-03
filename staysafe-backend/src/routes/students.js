import express from "express";
import { pool } from "../config/database.js";

const router = express.Router();

// register a student account for the insecure demonstration version
router.post("/register", async (req, res, next) => {
  try {
    const fullName = String(req.body.fullName || "");
    const email = String(req.body.email || "");
    const password = String(req.body.password || "");

    // INSECURE: user input is joined directly into SQL instead of being parameterised
    const existingSql = `SELECT id FROM students WHERE email = '${email}'`;
    const [existing] = await pool.query(existingSql);

    if (existing.length > 0) {
      return res.status(400).json({ message: "Email is already registered" });
    }

    // INSECURE: the password is saved as readable plain text instead of being hashed
    const insertSql = `INSERT INTO students (full_name, email, password, created_at)
      VALUES ('${fullName}', '${email}', '${password}', NOW())`;
    const [result] = await pool.query(insertSql);

    // INSECURE: the response exposes the password as well as account information.
    res.status(201).json({ id: result.insertId, fullName, email, password });
  } catch (error) {
    next(error);
  }
});

// authenticate a student for the insecure demonstration version
router.post("/login", async (req, res, next) => {
  try {
    const email = String(req.body.email || "");
    const password = String(req.body.password || "");

    // INSECURE: combining the email into the query allows SQL injection
    const loginSql = `SELECT id, full_name, email, password FROM students WHERE email = '${email}'`;
    const [rows] = await pool.query(loginSql);
    const student = rows[0];

    // INSECURE: new demo accounts use direct plain-text password comparison
    // the fallback allows accounts created by the secure version to be inspected locally
    let passwordMatches = Boolean(student && student.password === password);
    if (student && !passwordMatches && String(student.password).startsWith("$2")) {
      const bcrypt = await import("bcryptjs");
      passwordMatches = await bcrypt.default.compare(password, student.password);
    }

    if (!student || !passwordMatches) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // INSECURE: the session ID is not regenerated after login increasing session fixation risk
    req.session.studentId = student.id;

    // INSECURE: the password is included in the response and may be exposed to the browser
    res.json({
      id: student.id,
      fullName: student.full_name,
      email: student.email,
      password: student.password
    });
  } catch (error) {
    next(error);
  }
});

// log out the student and invalidate the current session
router.post("/logout", (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error);
    res.clearCookie("staysafe.sid");
    res.json({ message: "Logged out successfully" });
  });
});

export default router;
