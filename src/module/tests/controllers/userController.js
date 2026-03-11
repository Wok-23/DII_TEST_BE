const User = require("../../../database/models").User;
const UserLogin = require("../../../database/models").UserLogin;
const UserRole = require("../../../database/models").UserRole;
const UserLog = require("../../../database/models").UserLog;
const Company = require("../../../database/models").Company;
class UserController {
  static readAll(req, res, next) {
    User.findAll({
      include: [
        {
          model: UserLogin
        },
        {
          model: UserRole
        },
        {
          model: UserLog
        },
        {
          model: Company
        },
      ],
    })
      .then((users) => {
        res.status(200).json({
          status: 200,
          message: "Data fatched",
          data: users,
        });
      })
      .catch(next);
  }
}
module.exports = UserController;