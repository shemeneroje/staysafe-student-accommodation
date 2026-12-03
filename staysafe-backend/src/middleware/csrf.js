import crypto from "node:crypto";

// Give each session a CSRF token and require it on requests that change data.
export function provideCsrfToken(req, res) {
  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(32).toString("hex");
  }

  res.json({ csrfToken: req.session.csrfToken });
}

export function verifyCsrfToken(req, res, next) {
  const suppliedToken = req.get("X-CSRF-Token");
  const sessionToken = req.session?.csrfToken;

  if (!suppliedToken || !sessionToken) {
    return res.status(403).json({ message: "Invalid or missing CSRF token" });
  }

  const supplied = Buffer.from(suppliedToken);
  const expected = Buffer.from(sessionToken);

  if (supplied.length !== expected.length ||
      !crypto.timingSafeEqual(supplied, expected)) {
    return res.status(403).json({ message: "Invalid or missing CSRF token" });
  }

  next();
}
