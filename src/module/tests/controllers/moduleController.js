const Module = require("../../../database/models").Module;
const Permission = require("../../../database/models").Permission;
class ModuleController {
  static readAll(req, res, next) {
    Module.findAll({
      include: [
        {
          model: Permission
        },
      ],
    })
      .then((Modules) => {
        res.status(200).json({
          status: 200,
          message: "Data fatched",
          data: Modules,
        });
      })
      .catch(next);
  }
}
module.exports = ModuleController;