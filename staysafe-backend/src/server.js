import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import session from "express-session";
import MySQLSession from "express-mysql-session";
import rateLimit from "express-rate-limit";
import { pool, initialiseDatabase } from "./config/database.js";
import { provideCsrfToken } from "./middleware/csrf.js";
import accommodationRoutes from "./routes/accommodations.js";
import accommodationImageRoutes from "./routes/accommodationImages.js";
import studentRoutes from "./routes/students.js";
import bookingRoutes from "./routes/bookings.js";

const app = express();
const PORT = Number(process.env.PORT || 8080);
const frontendOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:5174";

// Allow the React application to make credentialled requests to this API.
app.use(cors({
  origin: frontendOrigin,
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "X-CSRF-Token"]
}));

// Add standard HTTP security headers.
app.use(helmet());
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: false, limit: "20kb" }));

// Store login sessions in MySQL rather than in the browser or server memory.
const MySQLStore = MySQLSession(session);
const sessionStore = new MySQLStore({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "staysafe_app",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "staysafe",
  createDatabaseTable: true,
  schema: {
    tableName: "sessions",
    columnNames: {
      session_id: "session_id",
      expires: "expires",
      data: "data"
    }
  }
});

app.use(session({
  name: "staysafe.sid",
  secret: process.env.SESSION_SECRET || "local-development-secret-change-this-before-deployment",
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 2
  }
}));

// Apply a small limit to authentication attempts to slow password guessing.
const authenticationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { message: "Too many authentication attempts. Please try again later." }
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "StaySafe API" });
});

// The browser requests a session-specific token before sending a state-changing request.
app.get("/api/csrf-token", provideCsrfToken);

app.use("/api/accommodations", accommodationRoutes);
app.use("/api/accommodations/:accommodationId/images", accommodationImageRoutes);
app.use("/api/students", (req, res, next) => {
  if (req.path === "/login" || req.path === "/register") {
    return authenticationLimiter(req, res, next);
  }
  next();
}, studentRoutes);
app.use("/api/bookings", bookingRoutes);

// Return a consistent error response without exposing database details to the browser.
app.use((error, req, res, next) => {
  console.error("StaySafe API error:", error.message);

  if (res.headersSent) return next(error);

  res.status(500).json({
    message: "An unexpected server error occurred"
  });
});

// Check the database connection and prepare any missing application tables.
try {
  await pool.query("SELECT 1");
  await initialiseDatabase();

  app.listen(PORT, () => {
    console.log(`StaySafe API listening on http://localhost:${PORT}`);
  });
} catch (error) {
  console.error("Could not start StaySafe API. Check the MySQL configuration:", error.message);
  process.exit(1);
}
