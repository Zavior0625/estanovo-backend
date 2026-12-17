const bcrypt = require("bcryptjs");
const validator = require("validator");
const User = require("../models/User");
const BadRequestError = require("../errors/BadRequestError");
const ConflictError = require("../errors/ConflictError");
const UnauthorizedError = require("../errors/UnauthorizedError");
const { generateToken } = require("../utils/jwt");

async function register(req, res, next) {
  try {
    const { firstName, lastName, email, password } = req.body || {};

    if (
      typeof firstName !== "string" ||
      typeof lastName !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      throw new BadRequestError("All registration fields are required");
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!validator.isEmail(normalizedEmail)) {
      throw new BadRequestError("Invalid email address");
    }

    if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
      throw new BadRequestError(
        "Password must contain at least 8 characters and cannot exceed 72 bytes"
      );
    }

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      throw new ConflictError("An account with this email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      firstName,
      lastName,
      email: normalizedEmail,
      password: hashedPassword,
      role: "tenant",
    });

    return res.status(201).json({
      status: "success",
      message: "Account created successfully",
      data: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return next(
        new ConflictError("An account with this email already exists")
      );
    }

    if (error.name === "ValidationError") {
      return next(new BadRequestError(error.message));
    }

    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body || {};

    if (typeof email !== "string" || typeof password !== "string") {
      throw new BadRequestError("Email and password are required");
    }

    const normalizedEmail = email.trim().toLowerCase();

    if (!validator.isEmail(normalizedEmail)) {
      throw new BadRequestError("Invalid email address");
    }

    if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const user = await User.findOne({
      email: normalizedEmail,
    }).select("+password");

    if (!user) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid || !user.isActive) {
      throw new UnauthorizedError("Invalid email or password");
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      status: "success",
      message: "Login successful",
      data: {
        token,
        user: {
          id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role,
          isActive: user.isActive,
        },
      },
    });
  } catch (error) {
    return next(error);
  }
}

function getMe(req, res, next) {
  try {
    const user = req.user;

    return res.status(200).json({
      status: "success",
      data: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = { register, login, getMe };
