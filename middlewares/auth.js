const mongoose = require("mongoose");
const User = require("../models/User");
const UnauthorizedError = require("../errors/UnauthorizedError");
const { verifyToken } = require("../utils/jwt");

async function auth(req, res, next) {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      throw new UnauthorizedError("Authentication required");
    }

    const parts = authorization.trim().split(/\s+/);

    if (
      parts.length !== 2 ||
      parts[0].toLowerCase() !== "bearer" ||
      !parts[1]
    ) {
      throw new UnauthorizedError("Invalid authorization header");
    }

    const token = parts[1];

    let payload;

    try {
      payload = verifyToken(token);
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        throw new UnauthorizedError("Authentication token expired");
      }

      if (
        error.name === "JsonWebTokenError" ||
        error.name === "NotBeforeError"
      ) {
        throw new UnauthorizedError("Invalid authentication token");
      }

      throw error;
    }

    if (
      typeof payload.sub !== "string" ||
      !mongoose.isObjectIdOrHexString(payload.sub)
    ) {
      throw new UnauthorizedError("Invalid authentication token");
    }

    const user = await User.findById(payload.sub);

    if (!user || !user.isActive) {
      throw new UnauthorizedError("Authentication required");
    }

    req.user = user;

    return next();
  } catch (error) {
    return next(error);
  }
}

module.exports = auth;
