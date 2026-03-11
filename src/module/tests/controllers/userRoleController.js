const User = require("../../../database/models").User;
const UserRole = require("../../../database/models").UserRole;
const Role = require("../../../database/models").Role;
class UserRoleController {
  static readAll(req, res, next) {
    UserRole.findAll({
      include: [
        {
          model: User
        },
        {
          model: Role
        },
      ],
    })
      .then((userRoles) => {
        res.status(200).json({
          status: 200,
          message: "Data fatched",
          data: userRoles,
        });
      })
      .catch(next);
  }
}
module.exports = UserRoleController;