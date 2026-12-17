const { celebrate, Joi, Segments } = require("celebrate");

const validateRegistration = celebrate({
  [Segments.BODY]: Joi.object()
    .keys({
      firstName: Joi.string().trim().min(2).max(50).required(),
      lastName: Joi.string().trim().min(2).max(50).required(),
      email: Joi.string().trim().lowercase().email().required(),
      password: Joi.string().min(8).max(72, "utf8").required(),
    })
    .required()
    .unknown(false),
});

const validateLogin = celebrate({
  [Segments.BODY]: Joi.object()
    .keys({
      email: Joi.string().trim().lowercase().email().required(),
      password: Joi.string().min(8).max(72, "utf8").required(),
    })
    .required()
    .unknown(false),
});

module.exports = {
  validateRegistration,
  validateLogin,
};
