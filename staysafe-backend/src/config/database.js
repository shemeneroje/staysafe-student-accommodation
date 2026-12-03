import mysql from "mysql2/promise";

// Create a connection pool so API requests can safely reuse MySQL connections.
export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "staysafe_app",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "staysafe",
  // Allow public key retrieval for local MySQL development.
  allowPublicKeyRetrieval: true,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  dateStrings: true
});

// Create the tables used by StaySafe without deleting existing accommodation data.
export async function initialiseDatabase() {
  const connection = await pool.getConnection();

  try {
    await connection.query(`
      CREATE TABLE IF NOT EXISTS accommodations (
        id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255),
        location VARCHAR(255),
        price DECIMAL(10,2),
        description TEXT,
        property_type VARCHAR(100),
        image_url VARCHAR(500),
        bedrooms INT,
        occupants INT,
        facilities TEXT
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS students (
        id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        full_name VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS booking_requests (
        id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        first_name VARCHAR(100),
        last_name VARCHAR(100),
        email VARCHAR(150),
        school_name VARCHAR(150),
        reason TEXT,
        accommodation_id BIGINT,
        student_id BIGINT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_booking_student (student_id)
      )
    `);

    // Add the ownership column when upgrading an older StaySafe database.
    const [bookingStudentColumn] = await connection.query(
      "SHOW COLUMNS FROM booking_requests LIKE 'student_id'"
    );

    if (bookingStudentColumn.length === 0) {
      await connection.query(
        "ALTER TABLE booking_requests ADD COLUMN student_id BIGINT NULL"
      );
      await connection.query(
        "CREATE INDEX idx_booking_student ON booking_requests (student_id)"
      );
    }

    await connection.query(`
      CREATE TABLE IF NOT EXISTS accommodation_images (
        id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
        accommodation_id BIGINT NOT NULL,
        image_url VARCHAR(500) NOT NULL,
        alt_text VARCHAR(255),
        display_order INT DEFAULT 0,
        INDEX idx_image_accommodation (accommodation_id)
      )
    `);
  } finally {
    connection.release();
  }
}
