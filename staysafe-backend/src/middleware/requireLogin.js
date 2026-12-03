// Protect private booking routes using the authenticated server-side session.
export function requireLogin(req, res, next) {
  if (!req.session.studentId) {
    return res.status(401).json({ message: "Please log in to continue" });
  }

  next();
}
