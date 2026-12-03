import express from "express";
import { body, validationResult } from "express-validator";
import { pool } from "../config/database.js";
import { requireLogin } from "../middleware/requireLogin.js";
import { verifyCsrfToken } from "../middleware/csrf.js";

const router = express.Router();

// All booking requests are private to the student who is signed in.
router.post("/", requireLogin, verifyCsrfToken, [
  body("firstName").trim().notEmpty().withMessage("First name is required")
    .isLength({ max: 100 }),
  body("lastName").trim().notEmpty().withMessage("Last name is required")
    .isLength({ max: 100 }),
  body("email").trim().isEmail().withMessage("Please enter a valid email address")
    .isLength({ max: 150 }),
  body("schoolName").trim().isLength({ max: 150 }),
  body("reason").optional({ values: "falsy" }).isLength({ max: 5000 }),
  body("accommodationId").isInt({ min: 1 }).withMessage("A valid accommodation is required")
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const {
      firstName, lastName, email, schoolName, reason, accommodationId
    } = req.body;

    // Check that the selected accommodation exists before saving the request.
    const [accommodations] = await pool.execute(
      "SELECT id FROM accommodations WHERE id = ?",
      [accommodationId]
    );

    if (accommodations.length === 0) {
      return res.status(400).json({ message: "Selected accommodation was not found" });
    }

    // Use the student ID from the trusted session, not a value supplied by the browser.
    const [result] = await pool.execute(
      `INSERT INTO booking_requests
       (first_name, last_name, email, school_name, reason,
        accommodation_id, student_id, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        firstName.trim(), lastName.trim(), email.trim().toLowerCase(),
        schoolName.trim(), reason || "", Number(accommodationId), req.session.studentId
      ]
    );

    const [savedRows] = await pool.execute(
      `SELECT id, first_name AS firstName, last_name AS lastName,
              email, school_name AS schoolName, reason,
              accommodation_id AS accommodationId,
              student_id AS studentId, created_at AS createdAt
       FROM booking_requests WHERE id = ? AND student_id = ?`,
      [result.insertId, req.session.studentId]
    );

    res.status(201).json(savedRows[0]);
  } catch (error) {
    next(error);
  }
});

// Return only booking requests owned by the authenticated student.
router.get("/", requireLogin, async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      `SELECT id, first_name AS firstName, last_name AS lastName,
              email, school_name AS schoolName, reason,
              accommodation_id AS accommodationId,
              student_id AS studentId, created_at AS createdAt
       FROM booking_requests
       WHERE student_id = ?
       ORDER BY created_at DESC`,
      [req.session.studentId]
    );

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

export default router;
