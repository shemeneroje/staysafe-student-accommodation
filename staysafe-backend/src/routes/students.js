import express from "express";
import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";
import { body, validationResult } from "express-validator";
import { pool } from "../config/database.js";
import { verifyCsrfToken } from "../middleware/csrf.js";

const router = express.Router();

// defines validation rules for the student registration form
const registrationValidation = [
  // checks that the full name is not empty and removes unnecessary spaces
  body("fullName").trim().notEmpty().withMessage("Full name is required")
    // Ensures the full name does not exceed 100 characters.
    .isLength({ max: 100 }).withMessage("Full name must be under 100 characters"),

  // Checks that the email address has a valid email format
  body("email").trim().isEmail().withMessage("Please enter a valid email address")
    // Limits the email address to 150 characters.
    .isLength({ max: 150 }).withMessage("Email must be under 150 characters"),

  // Checks that the password is between 8 and 72 characters long
  body("password").isLength({ min: 8, max: 72 })
    .withMessage("Password must be between 8 and 72 characters")
    // Requires the password to contain at least one number and one special character
    .matches(/^(?=.*\d)(?=.*[^a-zA-Z0-9\s]).+$/)
    .withMessage("Password must contain at least one number and one special character")
];

// Register a student and store only a BCrypt password hash
router.post("/register", verifyCsrfToken, registrationValidation, async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const fullName = req.body.fullName.trim();
    const email = req.body.email.trim().toLowerCase();
    const { password } = req.body;

    const [existing] = await pool.execute(
      "SELECT id FROM students WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: "Email is already registered" });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const [result] = await pool.execute(
      "INSERT INTO students (full_name, email, password, created_at) VALUES (?, ?, ?, NOW())",
      [fullName, email, passwordHash]
    );

    // Return safe account information only never send the password hash
    res.status(201).json({
      id: result.insertId,
      fullName,
      email
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ message: "Email is already registered" });
    }
    next(error);
  }
});

// Authenticate a student and create a server-side login session.
router.post("/login", verifyCsrfToken, [
  body("email").trim().isEmail().withMessage("Please enter a valid email address"),
  body("password").notEmpty().withMessage("Password is required")
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const email = req.body.email.trim().toLowerCase();
    const [rows] = await pool.execute(
      "SELECT id, full_name, email, password FROM students WHERE email = ?",
      [email]
    );

    const student = rows[0];
    const passwordMatches = student
      ? await bcrypt.compare(req.body.password, student.password)
      : false;

    if (!student || !passwordMatches) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Regenerate the session ID after authentication to reduce session fixation risk.
    req.session.regenerate((error) => {
      if (error) return next(error);

      req.session.studentId = student.id;
      req.session.csrfToken = randomBytes(32).toString("hex");

      req.session.save((saveError) => {
        if (saveError) return next(saveError);

        res.json({
          id: student.id,
          fullName: student.full_name,
          email: student.email
        });
      });
    });
  } catch (error) {
    next(error);
  }
});

// Log out the student and invalidate the server-side session.
router.post("/logout", verifyCsrfToken, (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error);

    res.clearCookie("staysafe.sid");
    res.json({ message: "Logged out successfully" });
  });
});

export default router;
