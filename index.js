require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();
const { PORT = 3000 } = process.env;

app.use(helmet());
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the Estanovo API",
    status: "success",
  });
});

app.listen(PORT, () => {
  console.log(`Estanovo server is running on port ${PORT}`);
});
