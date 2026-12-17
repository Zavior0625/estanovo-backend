const NotFoundError = require("../errors/NotFoundError");

function notFound(req, res, next) {
  next(new NotFoundError("Requested resource not found"));
}

module.exports = notFound;
