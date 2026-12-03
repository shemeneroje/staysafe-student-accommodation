-- StaySafe MySQL database schema.
-- Existing accommodation records are retained when these tables already exist.

CREATE DATABASE IF NOT EXISTS staysafe_insecure
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE staysafe_insecure;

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
);

CREATE TABLE IF NOT EXISTS students (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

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
);

CREATE TABLE IF NOT EXISTS accommodation_images (
  id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  accommodation_id BIGINT NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  alt_text VARCHAR(255),
  display_order INT DEFAULT 0,
  INDEX idx_image_accommodation (accommodation_id)
);
