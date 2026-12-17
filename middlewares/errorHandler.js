const { isCelebrateError } = require("celebrate");
const AppError = require("../errors/AppError");

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (isCelebrateError(err)) {
    const messages = [];

    for (const validationError of err.details.values()) {
      for (const detail of validationError.details) {
        messages.push(detail.message);
      }
    }

    return res.status(400).json({
      status: "error",
      message: messages.join(", "),
    });
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      status: "error",
      message: "Invalid JSON request body",
    });
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }

  console.error(err);

  return res.status(500).json({
    status: "error",
    message: "Internal server error",
  });
}

module.exports = errorHandler;
