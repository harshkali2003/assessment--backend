const jwt = require("jsonwebtoken");
require("dotenv").config();

const secret_key = process.env.JWT_SECRET_KEY;

function generateToken(data) {
  if (!data || !data._id || !data.role) {
    throw new Error("Invalid token payload");
  }
  return jwt.sign({ id: data._id, role: data.role }, secret_key, {
    expiresIn: "24h",
  });
}

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Authorization header missing" });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Token missing" });
  }

  jwt.verify(token, secret_key, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    req.user = decoded;
    next();
  });
}

function verifyAdmin(req, resp, next) {
  if (!req.user) {
    return resp.status(401).json({ message: "Unauthorized" });
  }

  if (req.user.role !== "admin") {
    return resp.status(403).json({ message: "Admin access only" });
  }

  next();
}

module.exports = { generateToken, verifyToken, verifyAdmin };
