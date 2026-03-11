const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();

const secret = process.env.JWT_SECRET;
const secretAccess = process.env.JWT_SECRET_ACCESS;

const generateToken = (payload) => {
  return jwt.sign(payload, secret, { expiresIn: "1d" });
};

const verifyToken = (token) => {
  let resdata;
  jwt.verify(token, secret, (error, decode) => {
    if (error) {
      resdata = null;
    } else {
      resdata = decode;
    }
  });

  if (resdata) {
    return resdata;
  }

  return null;
};

module.exports = {
  generateToken,
  verifyToken,
};
