
import "dotenv/config";
import express from "express";
import cors from "cors";
import session from "express-session";
import { pool, initialiseDatabase } from "./config/database.js";
import { provideCsrfToken } from "./middleware/csrf.js";
import accommodationRoutes from "./routes/accommodations.js";
import accommodationImageRoutes from "./routes/accommodationImages.js";
import studentRoutes from "./routes/students.js";
import bookingRoutes from "./routes/bookings.js";

const app = express();
const PORT = Number(process.env.PORT || 8080);
const frontendOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:5174";

// allow the React application to make credentialled requests to this API
app.use(cors({
  origin: frontendOrigin,
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "X-CSRF-Token"]
}));

// INSECURE: security headers are intentionally omitted for the assignment demonstration
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: false, limit: "20kb" }));

// INSECURE: use a predictable fallback secret and weak cookie settings
app.use(session({
  name: "staysafe.sid",
  secret: process.env.SESSION_SECRET || "insecure-demo-secret",
  resave: true,
  saveUninitialized: true,
  cookie: {
    httpOnly: false,
    secure: false,
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24
  }
}));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "StaySafe API" });
});

// the browser requests a session-specific token before sending a state-changing request
app.get("/api/csrf-token", provideCsrfToken);

app.use("/api/accommodations", accommodationRoutes);
app.use("/api/accommodations/:accommodationId/images", accommodationImageRoutes);

// INSECURE: student login and registration have no rate limiting
app.use("/api/students", studentRoutes);

app.use("/api/bookings", bookingRoutes);

// INSECURE: return detailed errors to the browser
app.use((error, req, res, next) => {
  console.error("StaySafe API error:", error);

  if (res.headersSent) return next(error);

  res.status(500).json({
    message: error.message,
    detail: error.sqlMessage || error.stack
  });
});

// check the database connection and prepare any missing application tables
try {
  await pool.query("SELECT 1");
  await initialiseDatabase();

  app.listen(PORT, () => {
    console.log(`INSECURE StaySafe demo API listening on http://localhost:${PORT}`);  
  });
} catch (error) {
  console.error("Could not start StaySafe API. Check the MySQL configuration:", error.message);
  process.exit(1);
}
