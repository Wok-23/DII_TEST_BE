const User = require("../../../database/models").User;
const UserLogin = require("../../../database/models").UserLogin;
class UserLoginController {
  static readAll(req, res, next) {
    UserLogin.findAll({
      include: [
        {
          model: User
        },
      ],
    })
      .then((userLogins) => {
        res.status(200).json({
          status: 200,
          message: "Data fatched",
          data: userLogins,
        });
      })
      .catch(next);
  }
}
module.exports = UserLoginController;