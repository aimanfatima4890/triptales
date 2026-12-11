const { validationResult } = require('express-validator');

// Put after express-validator rules. Returns 400 with clear messages.
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();
  res.status(400);
  const list = errors.array().map((e) => ({ field: e.path, message: e.msg }));
  const err = new Error(list.map((e) => e.message).join(', '));
  err.errors = list;
  next(err);
};

module.exports = validate;
