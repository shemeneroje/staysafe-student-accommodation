import express from "express";
import { pool } from "../config/database.js";

const router = express.Router();

// submit a booking request in the insecure version
router.post("/", async (req, res, next) => {
  try {
    const {
      firstName, lastName, email, schoolName, reason,
      accommodationId, studentId
    } = req.body;

    // INSECURE: this endpoint does not check whether a student is logged in
    // it also trusts studentId supplied by the browser instead of using the session
    const [result] = await pool.query(
      `INSERT INTO booking_requests
       (first_name, last_name, email, school_name, reason,
        accommodation_id, student_id, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
      [firstName, lastName, email, schoolName, reason || "", accommodationId || null, studentId || null]
    );

    res.status(201).json({
      id: result.insertId, firstName, lastName, email,
      schoolName, reason, accommodationId, studentId
    });
  } catch (error) {
    next(error);
  }
});

// get all booking requests in the insecure demonstration version
router.get("/", async (req, res, next) => {
  try {
    // INSECURE: there is no login check and no student ownership filter
    // any visitor can retrieve every student's booking details
    const [rows] = await pool.query(
      `SELECT id, first_name AS firstName, last_name AS lastName,
              email, school_name AS schoolName, reason,
              accommodation_id AS accommodationId,
              student_id AS studentId, created_at AS createdAt
       FROM booking_requests ORDER BY created_at DESC`
    );

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

export default router;
