const express = require("express");
const { register, login, getMe } = require("../controllers/authController");
const {
  validateRegistration,
  validateLogin,
} = require("../middlewares/validateAuth");
const {
  registrationLimiter,
  loginLimiter,
} = require("../middlewares/rateLimiter");
const auth = require("../middlewares/auth");

const router = express.Router();

router.post("/register", registrationLimiter, validateRegistration, register);

router.post("/login", loginLimiter, validateLogin, login);

router.get("/me", auth, getMe);

module.exports = router;
