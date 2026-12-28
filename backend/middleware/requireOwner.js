const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "learningpath_dev_jwt_secret_2026";
const OWNER_EMAILS = ["rmohanbabu817@gmail.com", "mohan@example.com", "admin@learningpath.com"];

/**
 * Express middleware ensuring only verified Website Owner / Admin tokens can inspect
 * registered public accounts or owner analytics.
 */
function requireOwner(req, res, next) {
  const authHeader = String(req.headers.authorization || "");
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";

  if (!token) {
    return res.status(403).json({
      success: false,
      message: "Owner Only Access Required."
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const email = String(decoded.email || "").trim().toLowerCase();
    const role = String(decoded.role || "").trim().toLowerCase();
    const isOwner = role === "admin" || role === "owner" || OWNER_EMAILS.includes(email);

    if (!isOwner) {
      return res.status(403).json({
        success: false,
        message: "Owner Only! Other users cannot view registered people list."
      });
    }

    req.ownerUser = decoded;
    return next();
  } catch (err) {
    return res.status(403).json({
      success: false,
      message: "Invalid or expired Owner session."
    });
  }
}

function requireSelfOrOwner(req, res, next) {
  const authHeader = String(req.headers.authorization || "");
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!token) {
    return res.status(403).json({ success: false, message: "Authentication required." });
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    const email = String(decoded.email || "").trim().toLowerCase();
    const role = String(decoded.role || "").trim().toLowerCase();
    const isOwner = role === "admin" || role === "owner" || OWNER_EMAILS.includes(email);
    if (!isOwner && String(decoded.id) !== String(req.params.id)) {
      return res.status(403).json({ success: false, message: "You can only update your own profile." });
    }
    req.authUser = decoded;
    return next();
  } catch (err) {
    return res.status(403).json({ success: false, message: "Invalid or expired session." });
  }
}

module.exports = requireOwner;
module.exports.requireSelfOrOwner = requireSelfOrOwner;
module.exports.OWNER_EMAILS = OWNER_EMAILS;
