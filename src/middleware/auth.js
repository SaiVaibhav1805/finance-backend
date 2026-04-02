const { verifyToken } = require("../utils/token");
const { sendError } = require("../utils/response");
const { users } = require("../data/store");

const authenticate = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    return sendError(res, "No authorization token provided", 401);
  }

  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return sendError(res, "Token format should be: Bearer <token>", 401);
  }

  const token = parts[1];

  try {
    const decoded = verifyToken(token);

    const user = users.find((u) => u.id === decoded.id);

    if (!user) {
      return sendError(res, "User no longer exists", 401);
    }

    if (!user.isActive) {
      return sendError(res, "Your account has been deactivated", 403);
    }

    req.user = user;
    next();

  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return sendError(res, "Token has expired, please log in again", 401);
    }
    return sendError(res, "Invalid token", 401);
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return sendError(res, "Not authenticated", 401);
    }

    if (!roles.includes(req.user.role)) {
      return sendError(
        res,
        `Access denied. Required role(s): ${roles.join(", ")}. Your role: ${req.user.role}`,
        403
      );
    }

    next();
  };
};

module.exports = { authenticate, authorize };