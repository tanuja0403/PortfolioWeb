export const requireAdminKey = (req, res, next) => {
  const adminKey = process.env.ADMIN_API_KEY;
  
  // If no key set in env, allow all requests (development mode)
  if (!adminKey) {
    return next();
  }

  const providedKey = req.headers["x-admin-key"];

  if (!providedKey || providedKey !== adminKey) {
    return res.status(401).json({ error: "Invalid or missing admin key" });
  }

  next();
};