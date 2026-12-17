require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const connectDB = require("./config/db");
const validateEnv = require("./config/env");
const User = require("./models/User");
const authRoutes = require("./routes/auth");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");

const app = express();
const { PORT = 3000 } = process.env;

// Middleware
app.use(helmet());
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the Estanovo API",
    status: "success",
  });
});

// API routes
app.use("/api/auth", authRoutes);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

// Initialize database and start server
async function startServer() {
  try {
    validateEnv();

    await connectDB();
    await User.init();

    app.listen(PORT, () => {
      console.log(`Estanovo server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server initialization failed:", error.message);
    process.exit(1);
  }
}

startServer();
