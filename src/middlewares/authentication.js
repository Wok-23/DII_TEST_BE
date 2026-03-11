const jwt = require("../helpers/jwt");
const User = require("../database/models").User;

const authentication = async (req, res, next) => {
  try {
    let token = req.headers.token ?? req.cookies[`X-TOKEN`];

    //Pengecekan token dari request header
    if (!token) {
      return next({ status: 401, message: "Authentication, Access Denied!" });
    }

    //Pengecekan token dari table token user
    const user = await User.findOne({ where: { token } });
    if (!user) {
      return next({ status: 401, message: "Authentication, Access Denied!" });
    }

    // verifikasi access token
    const decode = jwt.verifyToken(token);

    //If null akan membuat access token baru
    if (!decode) {
      return next({ status: 401, message: "Authentication. Invalid Token" });
    }

    if (
      user.id !== decode.id &&
      user.username !== decode.username &&
      user.fullName !== decode.fullName
    ) {
      return next({ status: 401, message: "Authentication. Invalid token" });
    }
    req.decode = decode;
    next();
  } catch (err) {
    console.log(err);
    next({ status: 401, message: "Authentication, invalid token" });
  }
};

module.exports = { authentication };
