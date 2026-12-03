import express from "express";
import { pool } from "../config/database.js";

const router = express.Router();

// Convert database column names into the camelCase fields used by React.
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

// Get all accommodation records.
router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM accommodations ORDER BY id");
    res.json(rows.map(formatAccommodation));
  } catch (error) {
    next(error);
  }
});

// Search by location using a parameterised query to prevent SQL injection.
router.get("/search", async (req, res, next) => {
  try {
    const location = String(req.query.location || "").trim();

    if (!location || location.length > 150) {
      return res.status(400).json({ message: "A valid location is required" });
    }

    const [rows] = await pool.execute(
      "SELECT * FROM accommodations WHERE location = ?",
      [location]
    );

    res.json(rows.map(formatAccommodation));
  } catch (error) {
    next(error);
  }
});

// Get one accommodation record.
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
