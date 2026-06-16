/**
 * Role-based access control middleware.
 * Usage: authorizeRoles("seller", "admin")
 *
 * Expects req.user to be set by a preceding auth middleware.
 * For now, we simulate auth by reading x-user-role and x-user-id headers.
 */
const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    // --- Simulate auth: read role and userId from headers ---
    const role = req.headers["x-user-role"];
    const userId = req.headers["x-user-id"];

    if (!role || !userId) {
      return res.status(401).json({
        message: "Unauthorized: missing x-user-role or x-user-id headers",
      });
    }

    // Attach user info to request for downstream use
    req.user = { _id: userId, role };

    if (!allowedRoles.includes(role)) {
      return res.status(403).json({
        message: `Forbidden: role '${role}' is not allowed. Required: ${allowedRoles.join(", ")}`,
      });
    }

    next();
  };
};

export default authorizeRoles;
