const jwt = require("jsonwebtoken");

function generateToken(userId) {
  return jwt.sign({}, process.env.JWT_SECRET, {
    algorithm: "HS256",
    subject: userId.toString(),
    expiresIn: process.env.JWT_EXPIRES_IN,
    issuer: "estanovo",
    audience: "estanovo-api",
  });
}

function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET, {
    algorithms: ["HS256"],
    issuer: "estanovo",
    audience: "estanovo-api",
  });
}

module.exports = {
  generateToken,
  verifyToken,
};
