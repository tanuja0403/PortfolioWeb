/**
 * When ADMIN_API_KEY is set, POST/DELETE write routes require header: X-Admin-Key: <same value>
 * When unset, writes are open (convenient for local dev only).
 */
export function requireAdminKey(req, res, next) {
  const expected = process.env.ADMIN_API_KEY;
  if (!expected) return next();
  const sent = req.get("x-admin-key");
  if (sent && sent === expected) return next();
  return res.status(401).json({ message: "Invalid or missing admin key" });
}
