const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : header.trim();

  if (!token || token === "null" || token === "undefined") {
    return res.status(401).json({ code: "NO_TOKEN", message: "Please sign in to continue." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;
    req.userRole = decoded.role;

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ code: "TOKEN_EXPIRED", message: "Your session expired. Please sign in again." });
    }
    return res
      .status(401)
      .json({ code: "INVALID_TOKEN", message: "Your session is no longer valid. Please sign in again." });
  }
};

module.exports = authMiddleware;
