import express from "express";
import { pool } from "../config/database.js";

const router = express.Router({ mergeParams: true });

// Retrieve images for a selected accommodation in their assigned display order.
router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      `SELECT id, accommodation_id AS accommodationId,
              image_url AS imageUrl, alt_text AS altText,
              display_order AS displayOrder
       FROM accommodation_images
       WHERE accommodation_id = ?
       ORDER BY display_order ASC`,
      [req.params.accommodationId]
    );

    res.json(rows);
  } catch (error) {
    next(error);
  }
});

export default router;
