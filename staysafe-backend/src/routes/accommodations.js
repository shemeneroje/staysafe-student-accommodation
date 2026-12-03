import express from "express";
import { pool } from "../config/database.js";

const router = express.Router();

// convert database column names into the camelCase fields used by React
function formatAccommodation(row) {
  return {
    id: row.id,
    title: row.title,
    location: row.location,
    price: row.price,
    description: row.description,
    propertyType: row.property_type ?? row.propertyType,
    imageUrl: row.image_url ?? row.imageUrl,
    bedrooms: row.bedrooms,
    occupants: row.occupants,
    facilities: row.facilities
  };
}

// get all accommodation records
router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM accommodations ORDER BY id");
    res.json(rows.map(formatAccommodation));
  } catch (error) {
    next(error);
  }
});

// search by location this insecure version builds SQL with user input
router.get("/search", async (req, res, next) => {
  try {
    const location = String(req.query.location || "").trim();

    // INSECURE demo: the location is inserted directly into the SQL string.
    // an attacker can change the meaning of this query with SQL injection input
    const sql = `SELECT * FROM accommodations WHERE location = '${location}'`;
    const [rows] = await pool.query(sql);

    res.json(rows.map(formatAccommodation));
  } catch (error) {
    next(error);
  }
});

// get one accommodation record
router.get("/:id", async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      "SELECT * FROM accommodations WHERE id = ?",
      [req.params.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Accommodation not found" });
    }

    res.json(formatAccommodation(rows[0]));
  } catch (error) {
    next(error);
  }
});

export default router;
