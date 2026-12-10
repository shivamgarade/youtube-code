const { body, validationResult } = require("express-validator");

function validate(req, res, next) {
  const error = validationResult(req);
  if (!error.isEmpty()) {
    return res.status(400).json({ error: error.array() });
  }
  next();
}

const registerValidationRules = [
  body("username")
    .optional()
    .isString()
    .withMessage("Username must be a string")
    .isLength({ min: 5 })
    .withMessage("Username must be between 5 characters long"),
  body("email")
    .custom((value) => {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(value)) {
        throw new Error("Invalid email format");
      }
      return true;
    })
    .isEmail()
    .withMessage("Email must be a valid email"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must be between 8 characters long"),
  validate,
];

module.exports = {
  registerValidationRules,
};
