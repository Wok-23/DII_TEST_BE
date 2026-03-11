const { validationResult } = require("express-validator");

const errorHandler = (err, req, res, next) => {
  console.log(err, "====");
  const status = err.status || 400;
  const message = err.message || ".";
  res.status(status).json({ status, err: message });
};

const errorValidate = (req, res, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return res
      .status(400)
      .send({ message: "Invalid Request", errors: result.array() });
  }
  next();
};
module.exports = { errorHandler, errorValidate };
