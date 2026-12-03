# StaySafe - Student Accommodation

StaySafe is a React application with a Node.js and Express API and a MySQL database.

## Project structure

- `frontend/` - React application powered by Vite
- `staysafe-backend/` - Node.js and Express API
- `staysafe-backend/database/schema.sql` - MySQL table definitions

## Requirements

- Node.js 20 or later
- MySQL 8 or later
- npm

## 1. Set up MySQL

Create the database and tables using `staysafe-backend/database/schema.sql`.

For example, from a terminal:

```bash
mysql -u root -p < staysafe-backend/database/schema.sql
```

The schema uses `CREATE TABLE IF NOT EXISTS`, so it does not delete existing accommodation records. Keep your existing `staysafe` database and its accommodation data.

Make sure the MySQL account used by the API has permission to read and write the `staysafe` database.

## 2. Configure the API

Open a terminal and run:

```bash
cd staysafe-backend
cp .env.example .env
```

Edit `.env` and enter the MySQL host, database name, username and password. Replace `SESSION_SECRET` with a long random secret before using the app beyond local development.

Install the backend packages and start the API:

```bash
npm install
npm run dev
```

The API runs at `http://localhost:8080`.

You can check that it is running at `http://localhost:8080/api/health`.

## 3. Start the React frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev -- --port 5174
```

Open `http://localhost:5174` in your browser.

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check API status |
| GET | `/api/accommodations` | Retrieve accommodation records |
| GET | `/api/accommodations/:id` | Retrieve one accommodation |
| GET | `/api/accommodations/search?location=Dublin` | Search by location |
| GET | `/api/accommodations/:id/images` | Retrieve accommodation gallery images |
| GET | `/api/csrf-token` | Obtain the session CSRF token |
| POST | `/api/students/register` | Register a student |
| POST | `/api/students/login` | Sign in and create a session |
| POST | `/api/students/logout` | End the current session |
| POST | `/api/bookings` | Submit a booking (login required) |
| GET | `/api/bookings` | View the signed-in student's bookings |

## Security features

- Parameterised MySQL queries for database access
- BCrypt password hashing
- Server-side sessions stored in MySQL
- HttpOnly session cookies
- CSRF token checks on state-changing requests
- Input validation for registration, login and booking requests
- Rate limiting on login and registration
- Helmet security headers
- Booking routes check the authenticated student ID and return only that student's bookings
- React renders user-provided content as text rather than injecting it as HTML

## Existing data and accounts

The API uses the existing MySQL `staysafe` database. Accommodation records are not seeded or overwritten by the setup script. Existing BCrypt password hashes can continue to be checked by the new API. If an account was previously stored with a plain-text password rather than a BCrypt hash, that account will need to be registered again with a new password.
