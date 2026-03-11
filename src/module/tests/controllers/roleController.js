const Role = require("../../../database/models").Role;
const UserRole = require("../../../database/models").UserRole;
const Permission = require("../../../database/models").Permission;
class RoleController {
  static readAll(req, res, next) {
    Role.findAll({
      include: [
        {
          model: UserRole
        },
        {
          model: Permission
        },
      ],
    })
      .then((Roles) => {
        res.status(200).json({
          status: 200,
          message: "Data fatched",
          data: Roles,
        });
      })
      .catch(next);
  }
}
module.exports = RoleController;