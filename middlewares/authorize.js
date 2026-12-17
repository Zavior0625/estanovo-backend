const UnauthorizedError = require("../errors/UnauthorizedError");
const ForbiddenError = require("../errors/ForbiddenError");

function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !req.user.isActive) {
      return next(new UnauthorizedError("Authentication required"));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new ForbiddenError("You do not have permission to perform this action")
      );
    }

    return next();
  };
}

module.exports = authorize;
