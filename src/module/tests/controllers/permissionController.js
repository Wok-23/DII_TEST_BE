const Role = require("../../../database/models").Role;
const Module = require("../../../database/models").Module;
const Permission = require("../../../database/models").Permission;
class PermissionController {
  static readAll(req, res, next) {
    Permission.findAll({
      include: [
        {
          model: Role
        },
        {
          model: Module
        },
      ],
    })
      .then((Permissions) => {
        res.status(200).json({
          status: 200,
          message: "Data fatched",
          data: Permissions,
        });
      })
      .catch(next);
  }
}
module.exports = PermissionController;